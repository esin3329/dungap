import test from 'node:test';
import assert from 'node:assert/strict';

// 무늬 텍스처용 최소 캔버스 대역
const ctx = new Proxy({}, { get: () => () => ({ addColorStop() {}, data: [] }), set: () => true });
globalThis.document = { createElement: () => ({ width: 0, height: 0, getContext: () => ctx }) };
const { noticeRate } = await import('../public/actors.js');

const look = (avg, area = 200) => ({ sum: avg * area, area, avg });
test('배경과 대비가 클수록, 움직일수록 빨리 들킨다', () => {
  const same = noticeRate(look(.01), false, 1), white = noticeRate(look(.5), false, 1);
  assert.ok(white > same, `흰 인형 ${white}, 위장 ${same}`);
  assert.ok(noticeRate(look(.1), true, 1) >= noticeRate(look(.1), false, 1));
});
