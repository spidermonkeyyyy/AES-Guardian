import React, { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AnimatedAppIcon } from '../../../components/AnimatedAppIcon';
import AppText from '../../../components/AppText';
import { AesButton, AesCard, AesScreenContainer } from '../components';
import { canAccessNurseWorkspace, getDatabase, useDemoRoleStore } from '../../../core';
import { t, useLocale } from '../../../localization';
import { RootStackParamList } from '../../../navigation/routes';
import { useTheme } from '../../../theme/ThemeContext';
import { useAesThemePalette } from '../../../theme/useAesThemePalette';

type ConfirmationRoute = RouteProp<RootStackParamList, 'submissionConfirmation'>;
type ConfirmationNavigation = NativeStackNavigationProp<RootStackParamList>;

export const SubmissionConfirmationScreen: React.FC = () => {
  const route = useRoute<ConfirmationRoute>();
  const navigation = useNavigation<ConfirmationNavigation>();
  const locale = useLocale();
  const palette = useAesThemePalette();
  const { colors } = useTheme();
  const { activeContext } = useDemoRoleStore();
  const [state, setState] = useState<'loading' | 'ready' | 'unavailable'>(
    route.params?.incidentId ? 'loading' : 'ready',
  );

  useEffect(() => {
    const incidentId = route.params?.incidentId;
    const userId = activeContext.userId;
    let active = true;
    if (!incidentId) {
      setState('ready');
      return () => { active = false; };
    }
    if (!canAccessNurseWorkspace(activeContext) || userId == null) {
      setState('unavailable');
      return () => { active = false; };
    }
    void getDatabase().getNurseIncidentById(incidentId, userId).then(record => {
      const current = useDemoRoleStore.getState().activeContext;
      if (!active) return;
      setState(record?.status === 'recorded' && canAccessNurseWorkspace(current) && current.userId === userId
        ? 'ready'
        : 'unavailable');
    }).catch(() => {
      if (active) setState('unavailable');
    });
    return () => { active = false; };
  }, [activeContext.role, activeContext.userId, route.params?.incidentId]);

  return (
    <AesScreenContainer testID="aes-submission-confirmation-screen">
      <View style={styles.content}>
        <AesCard style={[styles.card, { backgroundColor: palette.surface }]}>
          {state === 'loading' ? (
            <AppText accessibilityRole="alert" style={{ color: palette.textSecondary }}>
              {t('app.loading', locale)}
            </AppText>
          ) : state === 'unavailable' ? (
            <>
              <AppText accessibilityRole="alert" style={[styles.title, { color: palette.textPrimary }]}>
                {t('incident.unavailableTitle', locale)}
              </AppText>
              <AppText style={[styles.body, { color: palette.textSecondary }]}>
                {t('incident.unavailable', locale)}
              </AppText>
            </>
          ) : (
            <>
              <View style={[styles.icon, { backgroundColor: palette.primaryAction }]}>
                <AnimatedAppIcon
                  name="check"
                  size={34}
                  color={colors.successForeground}
                  animationName="check-draw"
                  trigger={1}
                  accessibilityLabel={t('incident.savedLocally', locale)}
                />
              </View>
              <AppText style={[styles.title, { color: palette.textPrimary }]}>
                {t('incident.savedLocally', locale)}
              </AppText>
              <AppText style={[styles.body, { color: palette.textSecondary }]}>
                {t('incident.confirmation', locale)}
              </AppText>
              <AppText style={[styles.body, { color: palette.textSecondary }]}>
                {t('incident.disclaimer', locale)}
              </AppText>
            </>
          )}
        </AesCard>
        <AesButton
          title={t('incident.care', locale)}
          onPress={() => navigation.navigate('personalCare')}
          variant="primary"
          testID="incident-confirmation-care"
        />
      </View>
    </AesScreenContainer>
  );
};

const styles = StyleSheet.create({
  content: { flex: 1, justifyContent: 'center', padding: 20, gap: 20 },
  card: { alignItems: 'center', padding: 24, gap: 14 },
  icon: { width: 68, height: 68, borderRadius: 34, justifyContent: 'center', alignItems: 'center' },
  title: { fontSize: 23, fontWeight: '700', textAlign: 'center' },
  body: { fontSize: 14, lineHeight: 21, textAlign: 'center' },
});

export default SubmissionConfirmationScreen;
