const test = require('node:test');
const assert = require('node:assert/strict');
const {
    isBlankLauncherDraft,
    comparableLauncherItems,
    discardBlankLauncherDrafts
} = require('./launcherDraft');

test('treats a fully empty draft as blank', () => {
    assert.equal(isBlankLauncherDraft({ name: '', link: '', img: '' }), true);
    assert.equal(isBlankLauncherDraft({ name: '  ', link: '', img: '' }), true);
    assert.equal(isBlankLauncherDraft({}), true);
});

test('keeps drafts that already have a name, link, or image', () => {
    assert.equal(isBlankLauncherDraft({ name: '계산기', link: '', img: '' }), false);
    assert.equal(isBlankLauncherDraft({ name: '', link: 'calc.exe', img: '' }), false);
    assert.equal(isBlankLauncherDraft({ name: '', link: '', img: 'icon.png' }), false);
});

test('drops blank drafts when comparing or discarding items', () => {
    const filled = { name: '계산기', link: 'calc.exe', img: '' };
    const blank = { name: '', link: '', img: '' };
    assert.deepEqual(comparableLauncherItems([filled, blank]), [filled]);
    assert.deepEqual(discardBlankLauncherDrafts([blank, filled, blank]), [filled]);
    assert.deepEqual(comparableLauncherItems(null), []);
});
