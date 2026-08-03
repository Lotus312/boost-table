/**
 * useTablePagination — 分页状态管理 composable (Vue 2 compatible)
 *
 * 封装分页的所有逻辑：
 * - 分页启用判断、模式判断（client/server）
 * - 页码、页大小、总页数计算
 * - 分页位置（top/bottom）
 * - 分页事件处理（change、sizeChange）
 * - client模式数据切片
 */
const DEFAULT_PAGE_SIZE = 10;

export function useTablePagination() {
  return {
    computed: {
      // 是否启用分页
      usePagination() {
        return this.pagination != null && this.pagination !== false;
      },
      // 分页模式：默认 client
      paginationMode() {
        if (!this.usePagination) return 'client';
        if (this.pagination.mode === 'client' || this.pagination.mode === 'server') {
          return this.pagination.mode;
        }
        return this.pagination.total != null && this.pagination.total > this.dataSource.length
          ? 'server'
          : 'client';
      },
      // 每页条数：默认 10
      pageSize() {
        return (this.usePagination && this.pagination.pageSize) || DEFAULT_PAGE_SIZE;
      },
      // 分页总数（server 模式用 pagination.total，client 模式用 localData.length）
      paginationTotal() {
        if (!this.usePagination) return 0;
        if (this.paginationMode === 'server') {
          return this.pagination.total != null ? this.pagination.total : this.dataSource.length;
        }
        return this.localData.length;
      },
      // 总页数：server 模式用 pagination.total，client 模式用 dataSource.length
      totalPages() {
        if (!this.usePagination) return 1;
        return Math.max(1, Math.ceil(this.paginationTotal / this.pageSize));
      },
      // 当前页：默认 1，<=0 当作 1
      currentPage() {
        if (!this.usePagination) return 1;
        const c = this.pagination.current;
        const normalized = c && c > 0 ? c : 1;
        return Math.min(normalized, this.totalPages);
      },
      // 是否显示分页器
      shouldShowPagination() {
        if (!this.usePagination) return false;
        if (this.pagination.hideOnSinglePage && this.totalPages <= 1) return false;
        return true;
      },
      paginationPositions() {
        const pos = this.pagination && this.pagination.position;
        if (Array.isArray(pos) && pos.length > 0) return pos;
        if (typeof pos === 'string' && pos) return [pos];
        return ['bottomRight'];
      },
      topPaginationPositions() {
        if (!this.shouldShowPagination) return [];
        return this.paginationPositions.filter((position) => position.startsWith('top'));
      },
      bottomPaginationPositions() {
        if (!this.shouldShowPagination) return [];
        return this.paginationPositions.filter((position) => position.startsWith('bottom'));
      },
      paginationOnTop() {
        return this.topPaginationPositions.length > 0;
      },
      paginationOnBottom() {
        return this.bottomPaginationPositions.length > 0;
      },
      displayStartIndex() {
        if (!this.usePagination || this.paginationMode === 'server') return 0;
        return (this.currentPage - 1) * this.pageSize;
      },
    },

    methods: {
      handlePageChange(page, pageSize) {
        this.$emit('update:current', page);
        this.emitTableChange('paginate', {
          pagination: { current: page, pageSize },
        });
        if (this.pagination && typeof this.pagination.onChange === 'function') {
          this.pagination.onChange(page, pageSize);
        }
      },
      handleSizeChange(size) {
        // 切换 pageSize 后 current 回到 1
        this.$emit('update:pageSize', size);
        this.$emit('update:current', 1);
        this.emitTableChange('paginate', {
          pagination: { current: 1, pageSize: size },
        });
        if (this.pagination) {
          if (typeof this.pagination.onShowSizeChange === 'function') {
            this.pagination.onShowSizeChange(1, size);
          }
          if (typeof this.pagination.onChange === 'function') {
            this.pagination.onChange(1, size);
          }
        }
      },
      // 实际渲染数据：client 模式从 localData 切片，server 模式直接用 localData
      getDisplayData(localData) {
        if (!this.usePagination || this.paginationMode === 'server') {
          return localData;
        }
        // client 模式：current 超出时回退到最后一页
        const page = Math.min(this.currentPage, this.totalPages);
        const start = (page - 1) * this.pageSize;
        const end = start + this.pageSize;
        return localData.slice(start, end);
      },
    },
  };
}
