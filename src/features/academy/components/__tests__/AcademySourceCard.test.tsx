import React from 'react';
import { render, fireEvent, screen } from '@testing-library/react-native';
import { Pressable } from 'react-native';
import { ThemeProvider } from '../../../../theme/ThemeContext';
import { AcademySourceCard } from '../AcademySourceCard';

const mockSource = {
  id: 'source-1',
  title: 'Test Source',
  evidenceClassification: 'guideline' as const,
};

describe('AcademySourceCard', () => {
  it('renders lesson chip and invokes onOpenLesson when pressed', () => {
    const onOpenLesson = jest.fn();
    const { getByTestId } = render(
      <ThemeProvider>
        <AcademySourceCard
          source={mockSource}
          locale="fr"
          direction="ltr"
          relatedLessons={[
            {
              moduleId: 'module-1',
              lessonId: 'lesson-1',
              title: 'Test Lesson',
            },
          ]}
          onOpenLesson={onOpenLesson}
        />
      </ThemeProvider>
    );

    const lessonChip = getByTestId('academy-reference-lesson-source-1-lesson-1');
    expect(lessonChip).toBeTruthy();

    fireEvent.press(lessonChip);
    expect(onOpenLesson).toHaveBeenCalledWith('module-1', 'lesson-1');
  });

  it('configures touch-area expansion (hitSlop) without changing visible dimensions', () => {
    const onOpenLesson = jest.fn();
    render(
      <ThemeProvider>
        <AcademySourceCard
          source={mockSource}
          locale="fr"
          direction="ltr"
          relatedLessons={[
            {
              moduleId: 'module-1',
              lessonId: 'lesson-1',
              title: 'Test Lesson',
            },
          ]}
          onOpenLesson={onOpenLesson}
        />
      </ThemeProvider>
    );

    // Find the lesson-chip Pressable by its testID
    const pressables = screen.UNSAFE_getAllByType(Pressable);
    const lessonChip = pressables.find(
      (node: any) => node.props?.testID === 'academy-reference-lesson-source-1-lesson-1'
    )!;
    expect(lessonChip).toBeTruthy();

    // Touch-area expansion: 4dp on each side → 48dp effective touch area (WCAG minimum)
    expect(lessonChip.props.hitSlop).toMatchObject({
      top: 4,
      bottom: 4,
      left: 4,
      right: 4,
    });

    // Visible chip dimensions unchanged: minHeight 40dp, not expanded visually to 48dp
    const style = lessonChip.props?.style;
    expect(style).toBeDefined();
    const flattenStyle = (s: any): Record<string, any> => {
      if (Array.isArray(s)) {
        return s.reduce((acc: any, item: any) => ({ ...acc, ...flattenStyle(item) }), {});
      }
      if (s && typeof s === 'object') {
        return { ...s };
      }
      return {};
    };
    const mergedStyle = flattenStyle(style);
    expect(mergedStyle.minHeight).toBe(40);
  });
});
