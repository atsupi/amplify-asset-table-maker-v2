import { describe, it, expect, vi, beforeEach } from 'vitest';
import { API } from 'aws-amplify';
import { queryAssetTables, getOptionData } from '../src/util';

// aws-amplify をモック化
vi.mock('aws-amplify', () => ({
  API: {
    graphql: vi.fn(),
    get: vi.fn(),
    post: vi.fn(),
  },
  graphqlOperation: vi.fn((query, variables) => ({ query, variables })),
}));

describe('util.ts', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe('queryAssetTables', () => {
    it('GraphQLレスポンスからアイテム配列を正しく抽出できること', async () => {
      const mockItems = [
        {
          id: '1',
          reportBy: 'user1',
          facility: 'fac1',
          storage: 'str1',
          date: '2026-12-11',
          primaryKey: 'pk1',
          assetType: 'PC',
          type: 'AssetTable',
        },
      ];

      vi.mocked(API.graphql).mockResolvedValueOnce({
        data: {
          listAssetTables: {
            items: mockItems,
          },
        },
      } as never);

      const result = await queryAssetTables();
      expect(result).toEqual(mockItems);
      expect(API.graphql).toHaveBeenCalledTimes(1);
    });

    it('APIエラー発生時は例外を投げず undefined を返すこと', async () => {
      vi.mocked(API.graphql).mockRejectedValueOnce(new Error('Network Error'));

      const result = await queryAssetTables();
      expect(result).toBeUndefined();
    });
  });

  describe('getOptionData', () => {
    it('指定したIDのオプションデータを取得できること', async () => {
      const mockOption = {
        id: 'opt-1',
        reportBy: 'user1',
        storage: 'str1',
        facility: 'fac1',
        assetType: 'PC',
      };

      vi.mocked(API.graphql).mockResolvedValueOnce({
        data: {
          getOption: mockOption,
        },
      } as never);

      const result = await getOptionData('opt-1');
      expect(result).toEqual(mockOption);
    });
  });
});
