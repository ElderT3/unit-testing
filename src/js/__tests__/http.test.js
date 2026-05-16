import { httpGet, httpPost } from '../http';

test('httpGet throws error', () => {
  expect(() => httpGet('http://server:8080')).toThrow(
    'http://server:8080',
  );
});

test('httpPost throws error', () => {
  expect(() => httpPost('http://server:8080')).toThrow(
    'http://server:8080',
  );
});
