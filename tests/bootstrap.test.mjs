import test from 'node:test';
import assert from 'node:assert/strict';

test('bootstrap package declares its development status', async () => {
  const packageJson = await import('../package.json', { with: { type: 'json' } });
  assert.equal(packageJson.default.name, 'netcash-typescript-sdk');
  assert.equal(packageJson.default.private, true);
});
