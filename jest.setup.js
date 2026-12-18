jest.mock('@react-native-async-storage/async-storage', () =>
  require('@react-native-async-storage/async-storage/jest/async-storage-mock')
);

jest.mock('react-native-keyboard-controller', () => {
  const ReactRuntime = require('react');
  const { Pressable, ScrollView, View } = require('react-native');

  const KeyboardToolbar = ({ button: Button, icon: Icon, theme, doneText }) => {
    const renderButton = (testID, accessibilityLabel, disabled, children) =>
      ReactRuntime.createElement(
        Button,
        {
          accessibilityHint: `Hint for ${accessibilityLabel}`,
          accessibilityLabel,
          disabled,
          key: testID,
          onPress: jest.fn(),
          testID,
          theme,
        },
        children,
      );

    return ReactRuntime.createElement(
      View,
      {
        testID: 'keyboard.toolbar',
        style: { backgroundColor: theme.light.background },
      },
      [
        renderButton(
          'keyboard.toolbar.previous',
          'Previous',
          true,
          ReactRuntime.createElement(Icon, { disabled: true, theme, type: 'prev' }),
        ),
        renderButton(
          'keyboard.toolbar.next',
          'Next',
          false,
          ReactRuntime.createElement(Icon, { disabled: false, theme, type: 'next' }),
        ),
        renderButton('keyboard.toolbar.done', 'Done', false, doneText),
      ],
    );
  };

  return {
    KeyboardAwareScrollView: ReactRuntime.forwardRef((props, ref) =>
      ReactRuntime.createElement(ScrollView, {
        ...props,
        ref,
        testID: props.testID ?? 'keyboard-aware-scroll-view',
      }),
    ),
    KeyboardProvider: ({ children }) =>
      ReactRuntime.createElement(View, { testID: 'keyboard-provider' }, children),
    KeyboardToolbar,
  };
});

jest.mock('@hugeicons/react-native', () => {
  const ReactRuntime = require('react');
  const { View } = require('react-native');

  return {
    HugeiconsIcon: jest.fn((props) =>
      ReactRuntime.createElement(View, {
        testID: props.testID,
        accessible: props.accessible,
        accessibilityLabel: props.accessibilityLabel,
        accessibilityRole: props.accessibilityRole,
        importantForAccessibility: props.importantForAccessibility,
      }),
    ),
  };
});
