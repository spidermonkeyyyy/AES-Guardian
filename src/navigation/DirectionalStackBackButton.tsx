import AppText from '../components/AppText';
import React from 'react';
import { StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { AppIcon } from '../components/AppIcon';
import { SanadPressable } from '../components/SanadPressable';
import { aesRadii } from '../theme/tokens';
import {
  getLayoutTextAlign,
  t,
  TranslationKey,
  useLayoutDirection,
  useLocale,
} from '../localization';
import { useTheme } from '../theme/ThemeContext';

const STACK_TITLE_KEYS: Partial<Record<string, TranslationKey>> = {
  aesGuardianWorkspace: 'workspace.nav.title',
  declarations: 'list.title',
  newDeclaration: 'form.title.new',
  declarationDetails: 'details.title',
  ohCoordinationQueue: 'oh.queue.title',
  ohCoordinationDetail: 'oh.detail.title',
  recordFollowUpEvent: 'oh.event.title',
  academyGlossary: 'academy.glossary.title',
  academySearch: 'academy.search.title',
  academyReferences: 'academy.references.title',
  aesGuardianProfile: 'profile.title',
  notificationCentre: 'notificationCentre.title',
  urgentFirstAid: 'nurse.urgent.title',
  personalCare: 'nurse.care.title',
  nurseIncidentDetail: 'nurse.care.recorded',
  nurseIncidentList: 'nurse.care.recordsTitle',
  clinicianCareQueue: 'nurse.clinician.title',
  clinicianCarePlanDetail: 'care.clinician.detailTitle',
  clinicianCareDetail: 'oh.detail.title',
};

export function getDirectionalStackBackSide(locale: Parameters<typeof t>[1]): 'left' | 'right' {
  return locale === 'ar' ? 'right' : 'left';
}

export function getLocalizedStackTitle(
  routeName: string,
  fallback: React.ReactNode,
  locale: Parameters<typeof t>[1],
): React.ReactNode {
  const key = STACK_TITLE_KEYS[routeName];
  return key ? t(key, locale) : fallback;
}

export interface DirectionalStackBackButtonProps {
  side: 'left' | 'right';
}

export const DirectionalStackBackButton: React.FC<DirectionalStackBackButtonProps> = ({ side }) => {
  const navigation = useNavigation();
  const locale = useLocale();
  const rtl = useLayoutDirection() === 'rtl';
  const { colors } = useTheme();
  const expectedSide = rtl ? 'right' : 'left';

  if (side !== expectedSide || !navigation.canGoBack()) {
    return null;
  }

  return (
    <SanadPressable
      style={styles.button}
      onPress={() => navigation.goBack()}
      accessibilityRole="button"
      accessibilityLabel={t('navigation.back', locale)}
      hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
      rippleBorderless
      rippleRadius={24}
      pressedOpacity={0.78}
      testID={`stack-back-${side}`}
    >
      <AppIcon
        name="back"
        size={22}
        color={colors.foreground}
      />
    </SanadPressable>
  );
};

export interface DirectionalStackHeaderTitleProps {
  children: React.ReactNode;
}

export const DirectionalStackHeaderTitle: React.FC<DirectionalStackHeaderTitleProps> = ({ children }) => {
  const layoutDirection = useLayoutDirection();
  const { colors } = useTheme();

  return (
    <AppText
      numberOfLines={1}
      maxFontSizeMultiplier={1.35}
      style={[
        styles.title,
        {
          color: colors.foreground,
          textAlign: getLayoutTextAlign(layoutDirection),
          writingDirection: layoutDirection,
        },
      ]}
    >
      {children}
    </AppText>
  );
};

const styles = StyleSheet.create({
  button: {
    width: 48,
    height: 48,
    borderRadius: aesRadii.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    flexShrink: 1,
  },
});
