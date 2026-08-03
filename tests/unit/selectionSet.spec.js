import { describe, it, expect } from 'vitest';
import { createSelectionSet } from '../../src/utils/selectionSet';

describe('createSelectionSet', () => {
  it('初始传入 key 数组创建 Set', () => {
    const set = createSelectionSet(['1', '2', '3']);
    expect(set.has('1')).toBe(true);
    expect(set.has('2')).toBe(true);
    expect(set.has('3')).toBe(true);
    expect(set.has('4')).toBe(false);
  });

  it('初始不传参数创建空 Set', () => {
    const set = createSelectionSet();
    expect(set.size).toBe(0);
  });

  it('add 添加单个 key', () => {
    const set = createSelectionSet();
    set.add('1');
    expect(set.has('1')).toBe(true);
    expect(set.size).toBe(1);
  });

  it('add 已存在的 key 不重复添加', () => {
    const set = createSelectionSet(['1']);
    set.add('1');
    expect(set.size).toBe(1);
  });

  it('remove 删除单个 key', () => {
    const set = createSelectionSet(['1', '2']);
    set.remove('1');
    expect(set.has('1')).toBe(false);
    expect(set.has('2')).toBe(true);
    expect(set.size).toBe(1);
  });

  it('remove 不存在的 key 不报错', () => {
    const set = createSelectionSet(['1']);
    set.remove('999');
    expect(set.size).toBe(1);
  });

  it('selectAll 批量添加当前页所有 key', () => {
    const set = createSelectionSet(['1']);
    set.selectAll(['2', '3', '4']);
    expect(set.has('1')).toBe(true);
    expect(set.has('2')).toBe(true);
    expect(set.has('3')).toBe(true);
    expect(set.has('4')).toBe(true);
    expect(set.size).toBe(4);
  });

  it('invert 反选当前页 key（已有变没有，没有变有）', () => {
    const set = createSelectionSet(['1', '3']);
    set.invert(['1', '2', '3', '4']);
    expect(set.has('1')).toBe(false);
    expect(set.has('2')).toBe(true);
    expect(set.has('3')).toBe(false);
    expect(set.has('4')).toBe(true);
    expect(set.size).toBe(2);
  });

  it('clear 清空所有选中', () => {
    const set = createSelectionSet(['1', '2', '3']);
    set.clear();
    expect(set.size).toBe(0);
    expect(set.has('1')).toBe(false);
  });

  it('getKeys 返回数组形式的 key 列表', () => {
    const set = createSelectionSet(['3', '1', '2']);
    const keys = set.getKeys();
    expect(Array.isArray(keys)).toBe(true);
    expect(keys.sort()).toEqual(['1', '2', '3']);
  });

  it('diff 计算新旧 key 数组的差异', () => {
    const set = createSelectionSet(['1', '2', '3']);
    const diff = set.diff(['2', '3', '4']);
    expect(diff.added).toEqual(['4']);
    expect(diff.removed).toEqual(['1']);
  });

  it('setKeys 整体替换并返回 diff', () => {
    const set = createSelectionSet(['1', '2']);
    const diff = set.setKeys(['2', '3']);
    expect(set.has('1')).toBe(false);
    expect(set.has('2')).toBe(true);
    expect(set.has('3')).toBe(true);
    expect(diff.added).toEqual(['3']);
    expect(diff.removed).toEqual(['1']);
  });

  it('Set 操作不触发 Vue 响应式（内部用原生 Set 非 Vue.set）', () => {
    const set = createSelectionSet(['1']);
    // 原生 Set 实例，不是 Vue 响应式代理
    expect(set.rawSet instanceof Set).toBe(true);
  });
});
