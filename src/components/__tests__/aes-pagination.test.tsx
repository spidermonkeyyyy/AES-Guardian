import React from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';
import { act, fireEvent, render } from '@testing-library/react-native';
import { AesPagination } from '../saved/AesPagination';
import { setLocale } from '../../localization';
import { ThemeProvider, useTheme } from '../../theme/ThemeContext';

const ThemeToggle = () => {
  const { isDark, toggleTheme } = useTheme();
  return (
    <Pressable onPress={toggleTheme} testID="toggle-theme">
      <Text>{isDark ? 'dark' : 'light'}</Text>
    </Pressable>
  );
};

const renderPagination = (
  currentPage: number,
  totalPages: number,
  onPageChange = jest.fn(),
) => {
  const component = render(
    <ThemeProvider>
      <AesPagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={onPageChange}
        previousLabel="Previous page"
        nextLabel="Next page"
        pageLabel={(page) => `Page ${page}`}
        testID="pagination"
      />
    </ThemeProvider>,
  );
  return { ...component, onPageChange };
};

describe('AesPagination', () => {
  afterEach(() => act(() => setLocale('fr')));

  test('moves between pages and disables navigation at both boundaries', () => {
    const { getByTestId, getByLabelText, onPageChange } = renderPagination(2, 4);

    expect(getByTestId('pagination-page-2').props.accessibilityState.selected).toBe(true);
    fireEvent.press(getByLabelText('Previous page'));
    expect(onPageChange).toHaveBeenCalledWith(1);
    fireEvent.press(getByLabelText('Page 4'));
    expect(onPageChange).toHaveBeenCalledWith(4);

    const firstPage = renderPagination(1, 4);
    expect(firstPage.getByLabelText('Previous page').props.accessibilityState.disabled).toBe(true);
    const lastPage = renderPagination(4, 4);
    expect(lastPage.getByLabelText('Next page').props.accessibilityState.disabled).toBe(true);
  });

  test('keeps every page and navigation button at least 48dp', () => {
    const { getByTestId } = renderPagination(3, 5);
    ['previous', 'page-1', 'page-2', 'page-3', 'page-4', 'page-5', 'next'].forEach((id) => {
      const style = StyleSheet.flatten(getByTestId(`pagination-${id}`).props.style);
      expect(style.minWidth).toBeGreaterThanOrEqual(48);
      expect(style.minHeight).toBeGreaterThanOrEqual(48);
    });
  });

  test('uses localized labels and reverses the row for Arabic', () => {
    act(() => setLocale('ar'));
    const { getByTestId, getByText, rerender } = render(
      <ThemeProvider>
        <AesPagination
          currentPage={2}
          totalPages={3}
          onPageChange={jest.fn()}
          previousLabel="الصفحة السابقة"
          nextLabel="الصفحة التالية"
          pageLabel={(page) => `الصفحة ${page}`}
          testID="pagination"
        />
      </ThemeProvider>,
    );
    expect(getByTestId('pagination').props.style).toEqual(
      expect.arrayContaining([expect.objectContaining({ flexDirection: 'row-reverse' })]),
    );
    expect(getByTestId('pagination-page-2').props.accessibilityLabel).toBe('الصفحة 2');
    expect(getByText('2')).toBeTruthy();

    act(() => setLocale('en'));
    rerender(
      <ThemeProvider>
        <AesPagination
          currentPage={2}
          totalPages={3}
          onPageChange={jest.fn()}
          previousLabel="Previous page"
          nextLabel="Next page"
          pageLabel={(page) => `Page ${page}`}
          testID="pagination"
        />
      </ThemeProvider>,
    );
    expect(
      StyleSheet.flatten(getByTestId('pagination').props.style).flexDirection,
    ).toBe('row');
    expect(getByTestId('pagination-page-2').props.accessibilityLabel).toBe('Page 2');
    expect(getByText('2')).toBeTruthy();
  });

  test('does not render controls when there is only one page', () => {
    const component = render(
      <ThemeProvider>
        <AesPagination
          currentPage={1}
          totalPages={1}
          onPageChange={jest.fn()}
          previousLabel="Previous page"
          nextLabel="Next page"
          pageLabel={(page) => `Page ${page}`}
          testID="pagination"
        />
      </ThemeProvider>,
    );
    expect(component.queryByTestId('pagination')).toBeNull();
  });

  test('updates page button colors with the active theme', () => {
    const component = render(
      <ThemeProvider>
        <ThemeToggle />
        <AesPagination
          currentPage={1}
          totalPages={3}
          onPageChange={jest.fn()}
          previousLabel="Previous page"
          nextLabel="Next page"
          pageLabel={(page) => `Page ${page}`}
          testID="pagination"
        />
      </ThemeProvider>,
    );
    const lightStyle = StyleSheet.flatten(
      component.getByTestId('pagination-page-1').props.style,
    );
    fireEvent.press(component.getByTestId('toggle-theme'));
    const darkStyle = StyleSheet.flatten(
      component.getByTestId('pagination-page-1').props.style,
    );
    expect(darkStyle.backgroundColor).not.toBe(lightStyle.backgroundColor);
  });

  test('shows an ellipsis instead of every distant page number', () => {
    const { getByTestId, queryByTestId } = renderPagination(50, 100);
    expect(getByTestId('pagination-page-1')).toBeTruthy();
    expect(getByTestId('pagination-page-50')).toBeTruthy();
    expect(getByTestId('pagination-page-100')).toBeTruthy();
    expect(queryByTestId('pagination-page-25')).toBeNull();
    expect(getByTestId('pagination-ellipsis-1')).toBeTruthy();
  });
});
