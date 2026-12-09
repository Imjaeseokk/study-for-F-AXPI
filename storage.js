'use strict';
// The old key is deliberately retained so a failed migration can be retried.
window.StudyStorage = (() => {
  const KEY = 'ai-engineering-study-v2';
  const LEGACY_KEY = 'ai-engineering-study-v1';
  const empty = () => ({schemaVersion:2,done:{},logs:[],drafts:{},levels:{},theme:'light'});
  const object = value => value && typeof value === 'object' && !Array.isArray(value);
  const date = value => typeof value === 'string' && Number.isFinite(Date.parse(value));
  const safeId = value => typeof value === 'string' && value.length > 0 && value.length <= 100;
  function validate(input) {
    if (!object(input) || input.schemaVersion !== 2 || !object(input.done) || !Array.isArray(input.logs) || !object(input.drafts) || !object(input.levels)) throw Error('지원하지 않는 백업 형식 또는 버전');
    const output = empty();
    for (const [id, at] of Object.entries(input.done)) if (safeId(id) && date(at)) output.done[id] = at;
    for (const [id, value] of Object.entries(input.drafts)) if (safeId(id) && typeof value === 'string') output.drafts[id] = value.slice(0,50000);
    for (const [id, value] of Object.entries(input.levels)) if (safeId(id) && Number.isInteger(value) && value >= 0 && value <= 4) output.levels[id] = value;
    output.logs = input.logs.map(log => {
      if (!object(log) || !['check','uncheck','study','level'].includes(log.kind) || !safeId(log.id) || !date(log.at)) throw Error('유효하지 않은 학습 이력이 있습니다');
      return {kind:log.kind,id:log.id,at:log.at,note:typeof log.note === 'string' ? log.note.slice(0,50000) : '',minutes:Math.max(0,Math.min(1440,Number(log.minutes)||0)),...(log.kind === 'level' ? {level: Number.isInteger(log.level) && log.level >= 0 && log.level <= 4 ? log.level : 0} : {})};
    });
    output.theme = input.theme === 'dark' ? 'dark' : 'light';
    return output;
  }
  function migrateLegacy(input) {
    if (!object(input) || input.schemaVersion !== undefined || (input.version !== undefined && input.version !== 1) || !object(input.done) || !Array.isArray(input.logs)) throw Error('기존 기록 형식을 읽을 수 없습니다');
    // Explicit product decision: all previously completed topics restart at L0.
    const next = empty();
    next.drafts = object(input.drafts) ? input.drafts : {};
    next.logs = input.logs;
    next.theme = input.theme;
    return validate(next);
  }
  function load(storage) {
    const current = storage.getItem(KEY);
    if (current !== null) return {state:validate(JSON.parse(current)),migrated:false};
    const legacy = storage.getItem(LEGACY_KEY);
    if (legacy === null) return {state:empty(),migrated:false};
    const state = migrateLegacy(JSON.parse(legacy));
    storage.setItem(KEY,JSON.stringify(state));
    return {state,migrated:true};
  }
  function save(storage,state) { storage.setItem(KEY,JSON.stringify(validate(state))); }
  function importBackup(input) {
    if (input?.schemaVersion === 2) return validate(input);
    return migrateLegacy(input);
  }
  return {KEY,LEGACY_KEY,empty,validate,migrateLegacy,load,save,importBackup};
})();
