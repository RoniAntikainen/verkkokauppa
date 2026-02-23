export function getOrCreateSid() {
  let sid = sessionStorage.getItem("sid");
  if (!sid) {
    sid = Math.random().toString(36).slice(2);
    sessionStorage.setItem("sid", sid);
  }
  return sid;
}
