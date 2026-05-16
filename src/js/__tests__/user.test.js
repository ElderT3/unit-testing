import { loadUser } from '../user';
import { httpGet } from '../http';

jest.mock('../http');

beforeEach(() => {
  jest.resetAllMocks();
});

test('should call loadUser once', () => {
  httpGet.mockReturnValue(JSON.stringify({}));

  const result = loadUser(1);

  expect(result).toEqual({});
  expect(httpGet).toHaveBeenCalledWith(
    'http://server:8080/users/1',
  );
});
