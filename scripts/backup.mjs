// 백업 · 복원 도구 (내 컴퓨터의 git 안에만 저장하고, 푸시하지 않는다)
//   npm run backup            지금 상태를 저장 (커밋 안 한 변경 · 새 파일 포함)
//   npm run backup 이름       이름을 붙여 저장
//   npm run backup:list       저장한 목록 보기
//   npm run restore 이름      그때 상태로 되돌리기 (되돌리기 직전 상태도 자동으로 저장)
// .env, node_modules 처럼 .gitignore 에 있는 파일은 저장하지도 건드리지도 않는다.
import { execFileSync } from "node:child_process";
import { copyFileSync, existsSync, rmSync, unlinkSync } from "node:fs";
import { join } from "node:path";

const run = (args, env = {}) =>
  execFileSync("git", args, { encoding: "utf8", env: { ...process.env, ...env }, maxBuffer: 1 << 28, stdio: ["ignore", "pipe", "pipe"] }).trim();

process.chdir(run(["rev-parse", "--show-toplevel"]));
const gitDir = run(["rev-parse", "--absolute-git-dir"]);
const PRE = "backup/";

/** 진짜 스테이징 영역을 건드리지 않도록 임시 인덱스에서 작업한다 */
function withTempIndex(fn) {
  const file = join(gitDir, `index-backup-${process.pid}`);
  if (existsSync(join(gitDir, "index"))) copyFileSync(join(gitDir, "index"), file);
  try {
    return fn({ GIT_INDEX_FILE: file });
  } finally {
    rmSync(file, { force: true });
  }
}

function save(label) {
  const d = new Date();
  const p = (n) => String(n).padStart(2, "0");
  const stamp = `${d.getFullYear()}${p(d.getMonth() + 1)}${p(d.getDate())}-${p(d.getHours())}${p(d.getMinutes())}${p(d.getSeconds())}`;
  const name = PRE + (label ? `${stamp}-${label.trim().replace(/[^\p{L}\p{N}_-]+/gu, "-")}` : stamp);
  run(["check-ref-format", "--branch", name]);
  withTempIndex((env) => {
    run(["add", "-A"], env);
    const commit = run(["commit-tree", run(["write-tree"], env), "-p", "HEAD", "-m", `백업: ${label || stamp}`]);
    run(["branch", name, commit]);
  });
  return name;
}

const files = (ref) => new Set(run(["ls-tree", "-r", "-z", "--name-only", ref]).split("\0").filter(Boolean));
const list = () => run(["for-each-ref", "--sort=-creatordate", "--format=%(refname:short)  (%(creatordate:format:%Y-%m-%d %H:%M))", "refs/heads/backup"]);

const [cmd, ...rest] = process.argv.slice(2);
const arg = rest.join(" ").trim();

try {
  if (cmd === "save") {
    const name = save(arg);
    console.log(`저장했습니다: ${name}\n되돌리려면: npm run restore ${name.slice(PRE.length)}`);
  } else if (cmd === "list") {
    console.log(list() || "저장한 백업이 없습니다.");
  } else if (cmd === "restore") {
    const name = PRE + arg.replace(/^backup\//, "");
    let found = Boolean(arg);
    try {
      run(["rev-parse", "--verify", "--quiet", `refs/heads/${name}`]);
    } catch {
      found = false;
    }
    if (!found) {
      console.error(`되돌릴 백업 이름을 적어 주세요. 예: npm run restore 이름\n\n${list() || "저장한 백업이 없습니다."}`);
      process.exit(1);
    }
    const target = `refs/heads/${name}`;
    const before = save("복원-직전");
    const keep = files(target);
    withTempIndex((env) => {
      run(["read-tree", target], env);
      run(["checkout-index", "-a", "-f"], env);
    });
    // 백업 이후에 생긴 파일만 지운다 (방금 "복원-직전" 백업에 들어 있으므로 다시 꺼낼 수 있다)
    // rmSync 는 윈도우에서 한글 경로를 조용히 건너뛰는 문제가 있어 unlinkSync 를 쓴다
    for (const f of files(`refs/heads/${before}`)) if (!keep.has(f) && existsSync(f)) unlinkSync(f);
    console.log(`${name} 상태로 되돌렸습니다.\n되돌리기 전 상태: npm run restore ${before.slice(PRE.length)}`);
  } else {
    console.log("사용법: npm run backup [이름] | npm run backup:list | npm run restore 이름");
  }
} catch (e) {
  console.error("실패했습니다:", e.stderr?.trim() || e.message);
  process.exit(1);
}
