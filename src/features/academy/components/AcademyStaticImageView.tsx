import React, { Component, type ErrorInfo, type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import Svg, { Circle, G, Line, Polygon, Rect } from 'react-native-svg';
import AppText from '../../../components/AppText';
import { AppIcon } from '../../../components/AppIcon';
import { getLayoutRowDirection, t } from '../../../localization';
import { useAesThemePalette } from '../../../theme/useAesThemePalette';
import type { AcademyLocale, ImageContentSection, LocalizedText } from '../types';
import { getAcademyTextLayout, localizedAcademyText } from '../usePublishedAcademy';
import {
  resolveLocalAcademyStaticImageAsset,
  type AcademyStaticImageAssetKind,
} from '../visual-assets';

interface AcademyStaticImageViewProps {
  section: ImageContentSection;
  locale: AcademyLocale;
  direction: 'ltr' | 'rtl';
}

interface SvgErrorBoundaryProps {
  fallback: ReactNode;
  children: ReactNode;
}

interface SvgErrorBoundaryState {
  hasError: boolean;
}

class StaticSvgErrorBoundary extends Component<SvgErrorBoundaryProps, SvgErrorBoundaryState> {
  state: SvgErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): SvgErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(_error: Error, _info: ErrorInfo): void {
    // Degrade locally to unavailable placeholder rather than crashing lesson reading.
  }

  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

interface VisualLegendItem {
  marker: string;
  text: LocalizedText;
  emphasis?: 'primary' | 'accent' | 'muted';
}

const VISUAL_LEGEND_ITEMS: Partial<Record<AcademyStaticImageAssetKind, VisualLegendItem[]>> = {
  'retrieval-practice-loop': [
    {
      marker: '1',
      emphasis: 'primary',
      text: {
        fr: 'Masquer la fiche et tenter un rappel sans aide',
        en: 'Hide the note and attempt unaided recall',
        ar: 'إخفاء الورقة ومحاولة الاستدعاء دون مساعدة',
      },
    },
    {
      marker: '2',
      emphasis: 'accent',
      text: {
        fr: 'Rouvrir la source pour repérer et corriger l’écart',
        en: 'Reopen the source to spot and repair gaps',
        ar: 'إعادة فتح المصدر لكشف الفجوة وتصحيحها',
      },
    },
    {
      marker: '3',
      emphasis: 'primary',
      text: {
        fr: 'Revenir à distance pour ancrer le rappel réel',
        en: 'Revisit later so real recall endures',
        ar: 'المراجعة بعد فترة لتثبيت الاستدعاء الفعلي',
      },
    },
    {
      marker: '≠',
      emphasis: 'muted',
      text: {
        fr: 'Boucle pointillée : relecture passive = illusion de maîtrise',
        en: 'Dashed bypass: passive rereading = fluency illusion',
        ar: 'المسار المتقطع: إعادة القراءة السلبية = وهم الإلمام',
      },
    },
  ],
  'aes-concept-trio': [
    {
      marker: 'A',
      emphasis: 'primary',
      text: {
        fr: 'Haut : Fluide + Porte d’entrée + Contact involontaire = AES',
        en: 'Top: Fluid + Entry portal + Unintended contact = AES',
        ar: 'الأعلى: سائل + منفذ دخول + تلامس غير مقصود = حادث تعرض',
      },
    },
    {
      marker: '1→3',
      emphasis: 'accent',
      text: {
        fr: 'Bas : Exposition ≠ Infection ≠ Maladie (états séparés)',
        en: 'Bottom: Exposure ≠ Infection ≠ Disease (distinct states)',
        ar: 'الأسفل: التعرض ≠ العدوى ≠ المرض (حالات منفصلة)',
      },
    },
  ],
  'exposure-routes': [
    {
      marker: '1',
      emphasis: 'primary',
      text: {
        fr: 'Percutanée (effraction)',
        en: 'Percutaneous (breach)',
        ar: 'عبر الجلد (اختراق)',
      },
    },
    {
      marker: '2',
      emphasis: 'accent',
      text: {
        fr: 'Muqueuse (projection)',
        en: 'Mucosal (splash)',
        ar: 'مخاطي (رشاش)',
      },
    },
    {
      marker: '3',
      emphasis: 'accent',
      text: {
        fr: 'Peau lésée (brèche)',
        en: 'Damaged skin (break)',
        ar: 'جلد متضرر (شق/جرح)',
      },
    },
    {
      marker: '4?',
      emphasis: 'muted',
      text: {
        fr: 'Peau saine / micro-lésion douteuse → contexte médical',
        en: 'Intact skin / uncertain micro-lesion → clinical review',
        ar: 'جلد سليم / آفة دقيقة مشكوك فيها ← تقييم سريري',
      },
    },
  ],
  'fluid-blood-context': [
    {
      marker: '1',
      emphasis: 'primary',
      text: {
        fr: 'Gauche : Sang et fluides biologiques retenus par le Guide',
        en: 'Left: Blood and specified fluids inside AES scope',
        ar: 'اليسار: الدم والسوائل المحددة ضمن سياق التعرض',
      },
    },
    {
      marker: '?',
      emphasis: 'accent',
      text: {
        fr: 'Centre : Filtre visuel « Sang visible présent ? »',
        en: 'Center: Visual gate “Is visible blood present?”',
        ar: 'الوسط: معيار «هل يوجد دم مرئي؟»',
      },
    },
    {
      marker: '2',
      emphasis: 'muted',
      text: {
        fr: 'Droite : Urine/salive/larmes/sueur sans vs avec sang visible',
        en: 'Right: Urine/saliva/tears/sweat without vs with visible blood',
        ar: 'اليمين: البول/اللعاب/الدموع/العرق دون دم ظاهر أو معه',
      },
    },
  ],
  'aes-reporting-registers': [
    {
      marker: '1',
      emphasis: 'accent',
      text: {
        fr: 'Col. 1 (Trait plein) : Faits observables + inconnues explicites',
        en: 'Col. 1 (Solid): Observable facts + explicit unknowns',
        ar: 'العمود 1 (خط متصل): الوقائع الملحوظة وما هو مجهول',
      },
    },
    {
      marker: '2',
      emphasis: 'muted',
      text: {
        fr: 'Col. 2 (Pointillés) : Suppositions, blâme, identité à exclure',
        en: 'Col. 2 (Dashed): Guesses, blame, identity leaks excluded',
        ar: 'العمود 2 (متقطع): استبعاد الافتراضات واللوم والمعرّفات',
      },
    },
    {
      marker: '3',
      emphasis: 'primary',
      text: {
        fr: 'Col. 3 (Double cadre) : Déclaration AT / CNAM distincte',
        en: 'Col. 3 (Double box): Separate occupational/CNAM filing',
        ar: 'العمود 3 (إطار مزدوج): التصريح الإداري المستقل',
      },
    },
  ],
  'prevention-system-layers': [
    {
      marker: '●',
      emphasis: 'accent',
      text: {
        fr: 'Centre : Acte de soin · Anneau 1 : Matériel & poste de travail',
        en: 'Core: Care act · Ring 1: Workspace & equipment setup',
        ar: 'المركز: فعل الرعاية · الحلقة 1: التجهيز ومكان العمل',
      },
    },
    {
      marker: '○',
      emphasis: 'primary',
      text: {
        fr: 'Anneau 2 : Circonstances (§8.4) · Externe : Collaboration métiers (p. 21)',
        en: 'Ring 2: Circumstances (§8.4) · Outer: Cross-role teamwork (p. 21)',
        ar: 'الحلقة 2: ظروف الحادث (§8.4) · الخارج: تعاون المهن (ص 21)',
      },
    },
  ],
  'ppe-components': [
    {
      marker: '1',
      emphasis: 'accent',
      text: {
        fr: 'Socle : Hygiène des mains + barrières ajustées à l’exposition',
        en: 'Base: Hand hygiene + barriers matched to exposure risk',
        ar: 'الأساس: نظافة اليدين + وسائل حماية ملائمة لخطر التعرض',
      },
    },
    {
      marker: '2',
      emphasis: 'primary',
      text: {
        fr: 'Modulaire selon le geste (pas un kit figé identique)',
        en: 'Modular by task (never one identical fixed kit)',
        ar: 'متدرج بحسب النشاط (وليس مجموعة موحدة ثابتة)',
      },
    },
  ],
  'sharps-container': [
    {
      marker: '✕',
      emphasis: 'muted',
      text: {
        fr: 'Pas de recapuchonnage ni de désassemblage manuel',
        en: 'No recapping and no manual disconnection',
        ar: 'تجنب إعادة التغطية أو الفصل اليدوي',
      },
    },
    {
      marker: '▬',
      emphasis: 'accent',
      text: {
        fr: 'Collecteur à proximité, non surchargé (repère visuel)',
        en: 'Container within reach, never overfilled (visual threshold)',
        ar: 'حاوية قريبة دون ملء مفرط (حد بصري واضح)',
      },
    },
  ],
  'm2-route-boundary': [
    {
      marker: '1',
      emphasis: 'primary',
      text: {
        fr: 'Gauche (traits pleins) : Décrire la porte d’entrée (cutanée/percutanée, muqueuse ou doute cutané)',
        en: 'Left (solid cards): State the portal factually (percutaneous/skin, mucosal, or skin uncertainty)',
        ar: 'اليسار (إطارات متصلة): وصف المسار بموضوعية (عبر الجلد، مخاطي، أو شك جلدي)',
      },
    },
    {
      marker: '2',
      emphasis: 'accent',
      text: {
        fr: 'Centre (flèche) : Prépare l’orientation vers l’évaluation professionnelle',
        en: 'Center (arrow): Prepares clear handover to professional evaluation',
        ar: 'الوسط (سهم): يهيّئ التقييم المهني الدقيق',
      },
    },
    {
      marker: '⊗',
      emphasis: 'muted',
      text: {
        fr: 'Droite (pointillés) : Soin exact, antiseptique et durée de rinçage réservés au protocole clinique validé',
        en: 'Right (dashed gate): Exact antiseptic agent and rinse timing stay inside validated clinical protocols',
        ar: 'اليمين (إطار متقطع): اختيار المطهر ومدة الشطف حكراً على البروتوكول السريري المعتمد',
      },
    },
  ],
  'm3-consultation-handover': [
    {
      marker: '5+1',
      emphasis: 'primary',
      text: {
        fr: 'Gauche : 5 repères factuels + inconnues explicites préparés sans auto-diagnostic',
        en: 'Left: 5 factual cues + explicit unknowns prepared without self-diagnosis',
        ar: 'اليسار: 5 معطيات واقعية + ما هو مجهول صراحة دون تشخيص ذاتي',
      },
    },
    {
      marker: '§7.3',
      emphasis: 'accent',
      text: {
        fr: 'Droite : 3 missions du médecin référent (recueil autorisé, évaluation, bilan/TPE si indiqué)',
        en: 'Right: 3 referring-physician duties (authorized info, risk check, indicated labs/PEP)',
        ar: 'اليمين: 3 مهام للطبيب المرجعي (جمع معطيات مخول، تقييم الخطر، وصف الفحص/الوقاية عند اللزوم)',
      },
    },
    {
      marker: '⊗',
      emphasis: 'muted',
      text: {
        fr: 'Bandeau bas (pointillés) : Pas de numéro local, de délai chiffré universel ni d’accès direct au dossier source',
        en: 'Bottom bar (dashed): No invented local route, universal deadline, or direct source-chart lookup',
        ar: 'الشريط السفلي (متقطع): دون رقم محلي أو مهلة رقمية موحدة أو الاطلاع الذاتي على ملف المصدر',
      },
    },
  ],
  'm4-followup-continuity': [
    {
      marker: '5',
      emphasis: 'accent',
      text: {
        fr: 'Gauche : 5 dimensions coordonnées du suivi (clinique, biologique, traitement, soutien, continuité)',
        en: 'Left: 5 coordinated follow-up pillars (clinical, lab, therapy support, psychological, continuity)',
        ar: 'اليسار: 5 أبعاد منسقة للمتابعة (سريرية، مخبرية، علاجية، نفسية، وتنظيمية)',
      },
    },
    {
      marker: 'Rx',
      emphasis: 'primary',
      text: {
        fr: 'Droite : Plan réévalué par la personne autorisée (calendriers biologiques en attente de validation)',
        en: 'Right: Care plan led by authorized clinicians (biological test schedules pending approval)',
        ar: 'اليمين: خطة تعيد تقييمها الجهة المخولة (الجداول الزمنية المخبرية قيد المصادقة)',
      },
    },
    {
      marker: '≠',
      emphasis: 'muted',
      text: {
        fr: 'Voie pointillée bloquée : « Se sentir bien / aucun symptôme » ≠ suivi terminé',
        en: 'Blocked dashed shortcut: “Feeling fine / no symptoms” ≠ follow-up completed',
        ar: 'المسار المتقطع الممنوع: «الشعور بالتحسن / غياب الأعراض» ≠ انتهاء المتابعة',
      },
    },
  ],
  'm4-03-result-interpretation': [
    {
      marker: '1',
      emphasis: 'primary',
      text: {
        fr: 'Résultat à un instant T',
        en: 'Result at one point in time',
        ar: 'نتيجة في لحظة واحدة',
      },
    },
    {
      marker: '2',
      emphasis: 'accent',
      text: {
        fr: 'Ce que vous observez ou rapportez',
        en: 'What you observe or report',
        ar: 'ما تلاحظه أو تبلغ عنه',
      },
    },
    {
      marker: 'Rx',
      emphasis: 'accent',
      text: {
        fr: 'Interprétation professionnelle',
        en: 'Professional interpretation',
        ar: 'تفسير المختص',
      },
    },
    {
      marker: '≠',
      emphasis: 'muted',
      text: {
        fr: 'Résultat rassurant ≠ suivi terminé',
        en: 'Reassuring result ≠ follow-up completed',
        ar: 'نتيجة مطمئنة ≠ انتهاء المتابعة',
      },
    },
  ],
  'm4-followup-dimensions': [
    {
      marker: '5',
      emphasis: 'accent',
      text: {
        fr: 'Cinq dimensions complémentaires reliées entre elles : clinique, biologique, thérapeutique (si prescrit), psychologique, continuité informationnelle et communicationnelle',
        en: 'Five complementary, interconnected dimensions: clinical, biological, therapeutic (if prescribed), psychological, informational and communication continuity',
        ar: 'خمسة أبعاد متكاملة ومترابطة: السريرية، المخبرية، العلاجية (إذا وصفت)، النفسية، واستمرارية المعلومات والاتصال',
      },
    },
    {
      marker: '↔',
      emphasis: 'primary',
      text: {
        fr: 'Flèches à double sens : chaque dimension influence les autres, sans ordre imposé ni étape obligatoire',
        en: 'Two-way arrows: each dimension influences the others, with no imposed order or mandatory step',
        ar: 'أسهم باتجاهين: كل بعد يؤثر في الآخرين، دون ترتيب مفروض أو خطوة إلزامية',
      },
    },
    {
      marker: 'A',
      emphasis: 'accent',
      text: {
        fr: 'Cercle central : l’adaptation individuelle traverse les cinq dimensions, sans être une sixième dimension',
        en: 'Central circle: individual adaptation runs across all five dimensions without being a sixth dimension',
        ar: 'الدائرة المركزية: التكيّف الفردي يشمل الأبعاد الخمسة دون أن يكون بعدًا سادسًا',
      },
    },
    {
      marker: '⊗',
      emphasis: 'muted',
      text: {
        fr: 'Anneau pointillé : ni calendrier fixe, ni checklist obligatoire, ni séquence de dépistage automatique',
        en: 'Dashed ring: no fixed schedule, mandatory checklist, or automatic testing sequence',
        ar: 'الحلقة المتقطعة: لا جدول ثابت ولا قائمة إلزامية ولا تسلسل فحوصات تلقائي',
      },
    },
  ],
};

function renderArtworkPrimitives(
  kind: AcademyStaticImageAssetKind,
  palette: ReturnType<typeof useAesThemePalette>,
): ReactNode {
  const stroke = palette.primaryAction;
  const accent = palette.accentGreen;
  const muted = palette.borderStrong;
  const cardFill = palette.surface;
  const softFill = palette.banners.info.bg;
  const subtleWarn = palette.banners.warning.bg;

  switch (kind) {
    case 'educational-diagram':
      return (
        <G>
          <Rect x={24} y={34} width={76} height={112} rx={12} fill={cardFill} stroke={stroke} strokeWidth={2.5} />
          <Circle cx={62} cy={68} r={16} fill={softFill} stroke={stroke} strokeWidth={2} />
          <Line x1={42} y1={104} x2={82} y2={104} stroke={muted} strokeWidth={2.5} strokeLinecap="round" />
          <Line x1={46} y1={118} x2={78} y2={118} stroke={muted} strokeWidth={2} strokeLinecap="round" />

          <Line x1={104} y1={90} x2={120} y2={90} stroke={accent} strokeWidth={3} strokeLinecap="round" />
          <Line x1={114} y1={84} x2={120} y2={90} stroke={accent} strokeWidth={3} strokeLinecap="round" />
          <Line x1={114} y1={96} x2={120} y2={90} stroke={accent} strokeWidth={3} strokeLinecap="round" />

          <Rect x={122} y={34} width={76} height={112} rx={12} fill={cardFill} stroke={accent} strokeWidth={2.5} />
          <Circle cx={160} cy={68} r={16} fill={softFill} stroke={accent} strokeWidth={2} />
          <Line x1={148} y1={68} x2={156} y2={76} stroke={accent} strokeWidth={2.5} strokeLinecap="round" />
          <Line x1={156} y1={76} x2={172} y2={60} stroke={accent} strokeWidth={2.5} strokeLinecap="round" />
          <Line x1={140} y1={104} x2={180} y2={104} stroke={muted} strokeWidth={2.5} strokeLinecap="round" />
          <Line x1={144} y1={118} x2={176} y2={118} stroke={muted} strokeWidth={2} strokeLinecap="round" />

          <Line x1={202} y1={90} x2={218} y2={90} stroke={stroke} strokeWidth={3} strokeLinecap="round" />
          <Line x1={212} y1={84} x2={218} y2={90} stroke={stroke} strokeWidth={3} strokeLinecap="round" />
          <Line x1={212} y1={96} x2={218} y2={90} stroke={stroke} strokeWidth={3} strokeLinecap="round" />

          <Rect x={220} y={34} width={76} height={112} rx={12} fill={cardFill} stroke={stroke} strokeWidth={2.5} />
          <Circle cx={258} cy={68} r={16} fill={softFill} stroke={stroke} strokeWidth={2} />
          <Line x1={240} y1={104} x2={276} y2={104} stroke={accent} strokeWidth={2.5} strokeLinecap="round" />
          <Line x1={244} y1={118} x2={272} y2={118} stroke={muted} strokeWidth={2} strokeLinecap="round" />
        </G>
      );
    case 'retrieval-practice-loop':
      return (
        <G>
          {/* Active retrieval diamond cycle: Top Recall -> Right Check -> Bottom Gap Repair -> Left Delayed Revisit */}
          <Rect x={116} y={14} width={88} height={36} rx={10} fill={cardFill} stroke={stroke} strokeWidth={2.5} />
          <Circle cx={136} cy={32} r={8} fill={softFill} stroke={stroke} strokeWidth={2} />
          <Line x1={150} y1={28} x2={190} y2={28} stroke={stroke} strokeWidth={2.5} strokeLinecap="round" />
          <Line x1={150} y1={37} x2={182} y2={37} stroke={muted} strokeWidth={2} strokeLinecap="round" />

          <Line x1={208} y1={42} x2={238} y2={68} stroke={accent} strokeWidth={2.5} strokeLinecap="round" />
          <Polygon points="238,68 228,67 235,59" fill={accent} />

          <Rect x={212} y={70} width={88} height={38} rx={10} fill={cardFill} stroke={accent} strokeWidth={2.5} />
          <Circle cx={230} cy={89} r={8} fill={softFill} stroke={accent} strokeWidth={2} />
          <Line x1={226} y1={89} x2={230} y2={93} stroke={accent} strokeWidth={2} strokeLinecap="round" />
          <Line x1={230} y1={93} x2={236} y2={85} stroke={accent} strokeWidth={2} strokeLinecap="round" />
          <Line x1={244} y1={85} x2={286} y2={85} stroke={accent} strokeWidth={2.5} strokeLinecap="round" />
          <Line x1={244} y1={94} x2={278} y2={94} stroke={muted} strokeWidth={2} strokeLinecap="round" />

          <Line x1={238} y1={110} x2={208} y2={132} stroke={stroke} strokeWidth={2.5} strokeLinecap="round" />
          <Polygon points="208,132 218,132 211,123" fill={stroke} />

          <Rect x={116} y={130} width={88} height={36} rx={10} fill={cardFill} stroke={stroke} strokeWidth={2.5} />
          <Circle cx={136} cy={148} r={8} fill={softFill} stroke={stroke} strokeWidth={2} />
          <Line x1={150} y1={144} x2={190} y2={144} stroke={stroke} strokeWidth={2.5} strokeLinecap="round" />
          <Line x1={150} y1={153} x2={182} y2={153} stroke={muted} strokeWidth={2} strokeLinecap="round" />

          <Line x1={112} y1={134} x2={82} y2={110} stroke={accent} strokeWidth={2.5} strokeLinecap="round" />
          <Polygon points="82,110 92,111 86,119" fill={accent} />

          <Rect x={20} y={70} width={88} height={38} rx={10} fill={cardFill} stroke={stroke} strokeWidth={2.5} />
          <Circle cx={38} cy={89} r={8} fill={softFill} stroke={stroke} strokeWidth={2} />
          <Line x1={52} y1={85} x2={94} y2={85} stroke={stroke} strokeWidth={2.5} strokeLinecap="round" />
          <Line x1={52} y1={94} x2={86} y2={94} stroke={muted} strokeWidth={2} strokeLinecap="round" />

          <Line x1={82} y1={68} x2={112} y2={42} stroke={stroke} strokeWidth={2.5} strokeLinecap="round" />
          <Polygon points="112,42 102,42 108,50" fill={stroke} />

          {/* Dashed passive shortcut inside center to depict fluency illusion */}
          <Rect x={122} y={76} width={76} height={26} rx={6} fill={subtleWarn} stroke={muted} strokeWidth={1.8} strokeDasharray="4 4" />
          <Line x1={134} y1={89} x2={186} y2={89} stroke={muted} strokeWidth={2} strokeDasharray="4 3" />
          <Line x1={154} y1={81} x2={166} y2={97} stroke={muted} strokeWidth={2.5} strokeLinecap="round" />
          <Line x1={166} y1={81} x2={154} y2={97} stroke={muted} strokeWidth={2.5} strokeLinecap="round" />
        </G>
      );
    case 'aes-concept-trio':
      return (
        <G>
          {/* Top row: 3 AES Exposure ingredients converging */}
          <Rect x={20} y={16} width={72} height={44} rx={8} fill={softFill} stroke={stroke} strokeWidth={2} />
          <Circle cx={36} cy={38} r={8} fill={cardFill} stroke={stroke} strokeWidth={2} />
          <Line x1={50} y1={34} x2={82} y2={34} stroke={stroke} strokeWidth={2.5} strokeLinecap="round" />
          <Line x1={50} y1={43} x2={76} y2={43} stroke={muted} strokeWidth={2} strokeLinecap="round" />

          <Line x1={96} y1={38} x2={116} y2={38} stroke={accent} strokeWidth={2.5} />
          <Line x1={106} y1={31} x2={106} y2={45} stroke={accent} strokeWidth={2.5} />

          <Rect x={120} y={16} width={76} height={44} rx={8} fill={softFill} stroke={stroke} strokeWidth={2} />
          <Circle cx={136} cy={38} r={8} fill={cardFill} stroke={accent} strokeWidth={2} />
          <Line x1={150} y1={34} x2={186} y2={34} stroke={stroke} strokeWidth={2.5} strokeLinecap="round" />
          <Line x1={150} y1={43} x2={178} y2={43} stroke={muted} strokeWidth={2} strokeLinecap="round" />

          <Line x1={200} y1={38} x2={220} y2={38} stroke={accent} strokeWidth={2.5} />
          <Line x1={210} y1={31} x2={210} y2={45} stroke={accent} strokeWidth={2.5} />

          <Rect x={224} y={16} width={76} height={44} rx={8} fill={cardFill} stroke={accent} strokeWidth={2.5} />
          <Line x1={238} y1={34} x2={286} y2={34} stroke={accent} strokeWidth={2.5} strokeLinecap="round" />
          <Line x1={238} y1={43} x2={278} y2={43} stroke={stroke} strokeWidth={2} strokeLinecap="round" />

          {/* Divider boundary between AES triad and distinct states below */}
          <Line x1={20} y1={74} x2={300} y2={74} stroke={muted} strokeWidth={1.8} strokeDasharray="6 4" />

          {/* Bottom row: 3 strictly separated clinical/temporal states with explicit barrier bars (≠) */}
          <Rect x={20} y={90} width={76} height={72} rx={10} fill={cardFill} stroke={accent} strokeWidth={2.5} />
          <Circle cx={58} cy={114} r={11} fill={softFill} stroke={accent} strokeWidth={2} />
          <Line x1={34} y1={138} x2={82} y2={138} stroke={accent} strokeWidth={2.5} strokeLinecap="round" />
          <Line x1={38} y1={148} x2={78} y2={148} stroke={muted} strokeWidth={2} strokeLinecap="round" />

          {/* Barrier 1 (≠) */}
          <Line x1={108} y1={96} x2={108} y2={156} stroke={muted} strokeWidth={2.5} strokeDasharray="4 4" />
          <Line x1={102} y1={122} x2={114} y2={122} stroke={stroke} strokeWidth={2} />
          <Line x1={102} y1={130} x2={114} y2={130} stroke={stroke} strokeWidth={2} />
          <Line x1={104} y1={134} x2={112} y2={118} stroke={accent} strokeWidth={2} />

          <Rect x={122} y={90} width={76} height={72} rx={10} fill={cardFill} stroke={stroke} strokeWidth={2} />
          <Circle cx={160} cy={114} r={11} fill={subtleWarn} stroke={stroke} strokeWidth={2} />
          <Line x1={136} y1={138} x2={184} y2={138} stroke={stroke} strokeWidth={2.5} strokeLinecap="round" />
          <Line x1={140} y1={148} x2={180} y2={148} stroke={muted} strokeWidth={2} strokeLinecap="round" />

          {/* Barrier 2 (≠) */}
          <Line x1={210} y1={96} x2={210} y2={156} stroke={muted} strokeWidth={2.5} strokeDasharray="4 4" />
          <Line x1={204} y1={122} x2={216} y2={122} stroke={stroke} strokeWidth={2} />
          <Line x1={204} y1={130} x2={216} y2={130} stroke={stroke} strokeWidth={2} />
          <Line x1={206} y1={134} x2={214} y2={118} stroke={accent} strokeWidth={2} />

          <Rect x={224} y={90} width={76} height={72} rx={10} fill={cardFill} stroke={stroke} strokeWidth={2} strokeDasharray="5 3" />
          <Circle cx={262} cy={114} r={11} fill={subtleWarn} stroke={muted} strokeWidth={2} />
          <Line x1={238} y1={138} x2={286} y2={138} stroke={muted} strokeWidth={2.5} strokeLinecap="round" />
          <Line x1={242} y1={148} x2={282} y2={148} stroke={muted} strokeWidth={2} strokeLinecap="round" />
        </G>
      );
    case 'fluid-blood-context':
      return (
        <G>
          {/* Left: Blood & specified high-context fluids */}
          <Rect x={18} y={24} width={96} height={132} rx={12} fill={softFill} stroke={stroke} strokeWidth={2.5} />
          <Circle cx={66} cy={62} r={16} fill={cardFill} stroke={stroke} strokeWidth={2.5} />
          <Circle cx={66} cy={62} r={7} fill={accent} />
          <Line x1={34} y1={102} x2={98} y2={102} stroke={stroke} strokeWidth={2.5} strokeLinecap="round" />
          <Line x1={38} y1={116} x2={94} y2={116} stroke={muted} strokeWidth={2} strokeLinecap="round" />
          <Line x1={44} y1={130} x2={88} y2={130} stroke={muted} strokeWidth={2} strokeLinecap="round" />

          {/* Center Filter Gate: Visible blood threshold */}
          <Polygon points="160,44 196,90 160,136 124,90" fill={cardFill} stroke={accent} strokeWidth={2.5} />
          <Circle cx={160} cy={86} r={9} fill={softFill} stroke={accent} strokeWidth={2} />
          <Line x1={154} y1={106} x2={166} y2={106} stroke={accent} strokeWidth={2.5} strokeLinecap="round" />

          {/* Branch top: Non-hematic WITHOUT visible blood (dashed outside primary blood gate) */}
          <Line x1={192} y1={72} x2={212} y2={52} stroke={muted} strokeWidth={2} strokeDasharray="4 3" />
          <Rect x={214} y={22} width={88} height={60} rx={10} fill={cardFill} stroke={muted} strokeWidth={2} strokeDasharray="5 4" />
          <Circle cx={238} cy={52} r={10} fill={cardFill} stroke={muted} strokeWidth={2} />
          <Line x1={256} y1={46} x2={290} y2={46} stroke={muted} strokeWidth={2.5} strokeLinecap="round" />
          <Line x1={256} y1={58} x2={284} y2={58} stroke={muted} strokeWidth={2} strokeLinecap="round" />

          {/* Branch bottom: Non-hematic WITH visible blood (accented inclusion) */}
          <Line x1={192} y1={108} x2={212} y2={128} stroke={accent} strokeWidth={2.5} />
          <Rect x={214} y={98} width={88} height={60} rx={10} fill={softFill} stroke={accent} strokeWidth={2.5} />
          <Circle cx={238} cy={128} r={10} fill={cardFill} stroke={accent} strokeWidth={2} />
          <Circle cx={238} cy={128} r={4} fill={accent} />
          <Line x1={256} y1={122} x2={290} y2={122} stroke={stroke} strokeWidth={2.5} strokeLinecap="round" />
          <Line x1={256} y1={134} x2={284} y2={134} stroke={accent} strokeWidth={2} strokeLinecap="round" />
        </G>
      );
    case 'aes-reporting-registers':
      return (
        <G>
          {/* Column 1: Observable facts (Solid green border + check mark) */}
          <Rect x={16} y={22} width={88} height={136} rx={12} fill={cardFill} stroke={accent} strokeWidth={2.5} />
          <Circle cx={60} cy={52} r={14} fill={softFill} stroke={accent} strokeWidth={2} />
          <Line x1={52} y1={52} x2={58} y2={58} stroke={accent} strokeWidth={2.5} strokeLinecap="round" />
          <Line x1={58} y1={58} x2={68} y2={46} stroke={accent} strokeWidth={2.5} strokeLinecap="round" />
          <Line x1={32} y1={84} x2={88} y2={84} stroke={stroke} strokeWidth={2.5} strokeLinecap="round" />
          <Line x1={32} y1={98} x2={80} y2={98} stroke={muted} strokeWidth={2} strokeLinecap="round" />
          <Rect x={32} y={114} width={56} height={24} rx={6} fill={softFill} stroke={accent} strokeWidth={1.5} />

          {/* Column 2: Excluded speculation/blame/identity (Dashed outline + X cross) */}
          <Rect x={116} y={22} width={88} height={136} rx={12} fill={subtleWarn} stroke={muted} strokeWidth={2} strokeDasharray="5 4" />
          <Circle cx={160} cy={52} r={14} fill={cardFill} stroke={muted} strokeWidth={2} />
          <Line x1={153} y1={45} x2={167} y2={59} stroke={muted} strokeWidth={2.5} strokeLinecap="round" />
          <Line x1={167} y1={45} x2={153} y2={59} stroke={muted} strokeWidth={2.5} strokeLinecap="round" />
          <Line x1={132} y1={84} x2={188} y2={84} stroke={muted} strokeWidth={2.5} strokeDasharray="4 3" />
          <Line x1={132} y1={98} x2={180} y2={98} stroke={muted} strokeWidth={2} strokeDasharray="4 3" />
          <Line x1={136} y1={126} x2={184} y2={126} stroke={muted} strokeWidth={2} strokeDasharray="3 4" />

          {/* Column 3: Separate administrative CNAM/employer dossier (Double-frame folder) */}
          <Rect x={216} y={22} width={88} height={136} rx={12} fill={cardFill} stroke={stroke} strokeWidth={2.5} />
          <Rect x={222} y={28} width={76} height={124} rx={8} fill={softFill} stroke={stroke} strokeWidth={1.2} />
          <Rect x={236} y={42} width={48} height={30} rx={5} fill={cardFill} stroke={stroke} strokeWidth={2} />
          <Line x1={236} y1={90} x2={284} y2={90} stroke={stroke} strokeWidth={2.5} strokeLinecap="round" />
          <Line x1={236} y1={104} x2={278} y2={104} stroke={muted} strokeWidth={2} strokeLinecap="round" />
          <Line x1={236} y1={118} x2={272} y2={118} stroke={muted} strokeWidth={2} strokeLinecap="round" />
        </G>
      );
    case 'prevention-system-layers':
      return (
        <G>
          {/* Outer ring: Cross-role collaboration (p. 21) */}
          <Circle cx={160} cy={90} r={76} fill={softFill} stroke={stroke} strokeWidth={2.5} />
          {/* 4 perimeter role nodes around outer layer */}
          <Circle cx={160} cy={18} r={9} fill={cardFill} stroke={stroke} strokeWidth={2} />
          <Circle cx={232} cy={90} r={9} fill={cardFill} stroke={stroke} strokeWidth={2} />
          <Circle cx={160} cy={162} r={9} fill={cardFill} stroke={stroke} strokeWidth={2} />
          <Circle cx={88} cy={90} r={9} fill={cardFill} stroke={stroke} strokeWidth={2} />

          {/* Middle ring: Training & circumstances analysis (§8.4 p. 22) */}
          <Circle cx={160} cy={90} r={54} fill={cardFill} stroke={accent} strokeWidth={2.2} strokeDasharray="6 4" />
          {/* Inner ring: Sharps & workspace setup */}
          <Circle cx={160} cy={90} r={34} fill={softFill} stroke={accent} strokeWidth={2} />
          {/* Center core: Care act */}
          <Rect x={144} y={76} width={32} height={28} rx={7} fill={cardFill} stroke={stroke} strokeWidth={2.5} />
          <Line x1={152} y1={90} x2={168} y2={90} stroke={accent} strokeWidth={2.5} strokeLinecap="round" />
          <Line x1={160} y1={82} x2={160} y2={98} stroke={accent} strokeWidth={2.5} strokeLinecap="round" />
        </G>
      );
    case 'ppe-components':
      return (
        <G>
          {/* Hand hygiene baseline circle + 3 modular barrier cards */}
          <Rect x={18} y={32} width={64} height={116} rx={10} fill={softFill} stroke={accent} strokeWidth={2.5} />
          <Circle cx={50} cy={72} r={14} fill={cardFill} stroke={accent} strokeWidth={2} />
          <Line x1={44} y1={72} x2={49} y2={77} stroke={accent} strokeWidth={2.5} strokeLinecap="round" />
          <Line x1={49} y1={77} x2={58} y2={67} stroke={accent} strokeWidth={2.5} strokeLinecap="round" />
          <Line x1={30} y1={106} x2={70} y2={106} stroke={stroke} strokeWidth={2.5} strokeLinecap="round" />

          <Line x1={88} y1={90} x2={102} y2={90} stroke={accent} strokeWidth={2.5} />
          <Line x1={95} y1={83} x2={95} y2={97} stroke={accent} strokeWidth={2.5} />

          {/* Gloves module */}
          <Rect x={108} y={32} width={60} height={116} rx={10} fill={cardFill} stroke={stroke} strokeWidth={2} />
          <Rect x={122} y={54} width={12} height={44} rx={6} fill={softFill} stroke={accent} strokeWidth={2} />
          <Rect x={142} y={54} width={12} height={44} rx={6} fill={softFill} stroke={accent} strokeWidth={2} />
          <Line x1={120} y1={116} x2={156} y2={116} stroke={muted} strokeWidth={2.5} strokeLinecap="round" />

          {/* Facial/splash barrier module */}
          <Rect x={176} y={32} width={60} height={116} rx={10} fill={cardFill} stroke={stroke} strokeWidth={2} strokeDasharray="5 3" />
          <Circle cx={206} cy={66} r={14} fill={softFill} stroke={stroke} strokeWidth={2} />
          <Rect x={188} y={84} width={36} height={22} rx={6} fill={softFill} stroke={accent} strokeWidth={2} />
          <Line x1={188} y1={122} x2={224} y2={122} stroke={muted} strokeWidth={2.5} strokeLinecap="round" />

          {/* Gown/apron barrier module */}
          <Rect x={244} y={32} width={58} height={116} rx={10} fill={cardFill} stroke={stroke} strokeWidth={2} strokeDasharray="5 3" />
          <Rect x={256} y={50} width={34} height={54} rx={8} fill={softFill} stroke={stroke} strokeWidth={2} />
          <Line x1={256} y1={70} x2={290} y2={70} stroke={accent} strokeWidth={2} />
          <Line x1={258} y1={120} x2={288} y2={120} stroke={muted} strokeWidth={2.5} strokeLinecap="round" />
        </G>
      );
    case 'sharps-container':
      return (
        <G>
          {/* Left box: No-recapping & no manual disconnect icon */}
          <Rect x={18} y={34} width={96} height={112} rx={12} fill={subtleWarn} stroke={muted} strokeWidth={2} strokeDasharray="5 4" />
          <Line x1={38} y1={108} x2={92} y2={58} stroke={stroke} strokeWidth={3} strokeLinecap="round" />
          <Circle cx={66} cy={84} r={24} fill="none" stroke={accent} strokeWidth={2.5} />
          <Line x1={48} y1={66} x2={84} y2={102} stroke={accent} strokeWidth={2.5} strokeLinecap="round" />
          <Line x1={34} y1={128} x2={98} y2={128} stroke={muted} strokeWidth={2} strokeLinecap="round" />

          {/* Right: Dedicated sharps container nearby with dashed fill limit */}
          <Rect x={144} y={24} width={144} height={24} rx={6} fill={softFill} stroke={stroke} strokeWidth={2.5} />
          <Rect x={156} y={48} width={120} height={108} rx={10} fill={cardFill} stroke={stroke} strokeWidth={2.5} />
          <Line x1={164} y1={82} x2={268} y2={82} stroke={accent} strokeWidth={2.5} strokeDasharray="6 4" />
          <Circle cx={216} cy={118} r={18} fill={softFill} stroke={stroke} strokeWidth={2} />
          <Line x1={216} y1={108} x2={216} y2={128} stroke={stroke} strokeWidth={2.5} />
          <Line x1={206} y1={118} x2={226} y2={118} stroke={stroke} strokeWidth={2.5} />
        </G>
      );
    case 'exposure-routes':
      return (
        <G>
          {/* 4-column visual: Percutaneous | Mucosal | Damaged skin | Intact skin / uncertain border */}
          {/* 1. Percutaneous */}
          <Rect x={14} y={26} width={66} height={128} rx={10} fill={cardFill} stroke={stroke} strokeWidth={2.5} />
          <Line x1={22} y1={100} x2={72} y2={100} stroke={muted} strokeWidth={3} />
          <Line x1={30} y1={52} x2={58} y2={118} stroke={accent} strokeWidth={3} strokeLinecap="round" />
          <Polygon points="58,118 49,112 57,106" fill={accent} />

          {/* 2. Mucosal splash */}
          <Rect x={88} y={26} width={66} height={128} rx={10} fill={cardFill} stroke={accent} strokeWidth={2.5} />
          <Circle cx={121} cy={88} r={18} fill={softFill} stroke={accent} strokeWidth={2} />
          <Circle cx={121} cy={88} r={6} fill={stroke} />
          <Circle cx={104} cy={56} r={3.5} fill={accent} />
          <Circle cx={121} cy={48} r={4} fill={accent} />
          <Circle cx={136} cy={58} r={3.5} fill={accent} />

          {/* 3. Damaged skin */}
          <Rect x={162} y={26} width={66} height={128} rx={10} fill={cardFill} stroke={accent} strokeWidth={2.5} />
          <Line x1={170} y1={96} x2={186} y2={96} stroke={stroke} strokeWidth={3} strokeLinecap="round" />
          <Line x1={204} y1={96} x2={220} y2={96} stroke={stroke} strokeWidth={3} strokeLinecap="round" />
          <Polygon points="186,96 195,112 204,96" fill={subtleWarn} stroke={accent} strokeWidth={2} />
          <Circle cx={195} cy={72} r={5} fill={accent} />

          {/* 4. Intact skin vs uncertain micro-lesion */}
          <Rect x={236} y={26} width={70} height={128} rx={10} fill={cardFill} stroke={muted} strokeWidth={2} strokeDasharray="5 3" />
          <Line x1={246} y1={96} x2={296} y2={96} stroke={stroke} strokeWidth={3.5} strokeLinecap="round" />
          <Circle cx={271} cy={70} r={11} fill={subtleWarn} stroke={muted} strokeWidth={2} strokeDasharray="3 3" />
          <Line x1={266} y1={124} x2={276} y2={124} stroke={muted} strokeWidth={2.5} />
        </G>
      );
    case 'm2-route-boundary':
      return (
        <G>
          {/* Left column: 3 factual route portals */}
          <Rect x={16} y={24} width={104} height={34} rx={8} fill={cardFill} stroke={stroke} strokeWidth={2.5} />
          <Circle cx={34} cy={41} r={7} fill={softFill} stroke={stroke} strokeWidth={2} />
          <Line x1={48} y1={41} x2={106} y2={41} stroke={stroke} strokeWidth={2.5} strokeLinecap="round" />

          <Rect x={16} y={70} width={104} height={34} rx={8} fill={cardFill} stroke={stroke} strokeWidth={2.5} />
          <Polygon points="28,87 38,81 38,93" fill={softFill} stroke={stroke} strokeWidth={2} />
          <Line x1={48} y1={87} x2={106} y2={87} stroke={stroke} strokeWidth={2.5} strokeLinecap="round" />

          <Rect x={16} y={116} width={104} height={34} rx={8} fill={cardFill} stroke={stroke} strokeWidth={2} strokeDasharray="4 2" />
          <Circle cx={34} cy={133} r={7} fill={subtleWarn} stroke={muted} strokeWidth={2} />
          <Line x1={48} y1={133} x2={106} y2={133} stroke={muted} strokeWidth={2.5} strokeLinecap="round" />

          {/* Middle handover connector */}
          <Line x1={124} y1={87} x2={176} y2={87} stroke={accent} strokeWidth={3} strokeLinecap="round" />
          <Polygon points="172,79 188,87 172,95" fill={accent} />

          {/* Right gated clinical boundary container */}
          <Rect x={192} y={24} width={112} height={126} rx={12} fill={subtleWarn} stroke={muted} strokeWidth={2.5} strokeDasharray="6 3" />
          <Circle cx={248} cy={58} r={18} fill={cardFill} stroke={accent} strokeWidth={2.5} />
          <Line x1={238} y1={48} x2={258} y2={68} stroke={muted} strokeWidth={2.5} strokeLinecap="round" />
          <Line x1={212} y1={96} x2={284} y2={96} stroke={muted} strokeWidth={2.5} strokeLinecap="round" />
          <Line x1={212} y1={114} x2={276} y2={114} stroke={muted} strokeWidth={2} strokeLinecap="round" />
          <Rect x={214} y={128} width={68} height={14} rx={4} fill={cardFill} stroke={muted} strokeWidth={1.5} />
        </G>
      );
    case 'm3-consultation-handover':
      return (
        <G>
          {/* Left card: 5 factual cues + 1 explicit unknown */}
          <Rect x={16} y={20} width={120} height={106} rx={10} fill={cardFill} stroke={stroke} strokeWidth={2.5} />
          <Circle cx={32} cy={38} r={5} fill={stroke} />
          <Line x1={44} y1={38} x2={122} y2={38} stroke={stroke} strokeWidth={2.5} strokeLinecap="round" />
          <Circle cx={32} cy={54} r={5} fill={stroke} />
          <Line x1={44} y1={54} x2={118} y2={54} stroke={stroke} strokeWidth={2.5} strokeLinecap="round" />
          <Circle cx={32} cy={70} r={5} fill={stroke} />
          <Line x1={44} y1={70} x2={124} y2={70} stroke={stroke} strokeWidth={2.5} strokeLinecap="round" />
          <Circle cx={32} cy={86} r={5} fill={stroke} />
          <Line x1={44} y1={86} x2={114} y2={86} stroke={stroke} strokeWidth={2.5} strokeLinecap="round" />
          <Circle cx={32} cy={102} r={5} fill={stroke} />
          <Line x1={44} y1={102} x2={120} y2={102} stroke={stroke} strokeWidth={2.5} strokeLinecap="round" />
          <Rect x={24} y={110} width={104} height={10} rx={3} fill={softFill} stroke={accent} strokeWidth={1.5} />

          {/* Arrow between nurse prep and physician evaluation */}
          <Line x1={142} y1={73} x2={174} y2={73} stroke={accent} strokeWidth={3} strokeLinecap="round" />
          <Polygon points="170,66 184,73 170,80" fill={accent} />

          {/* Right card: 3 physician-only roles (§7.3) */}
          <Rect x={188} y={20} width={116} height={106} rx={10} fill={softFill} stroke={accent} strokeWidth={2.5} />
          <Rect x={200} y={32} width={92} height={24} rx={6} fill={cardFill} stroke={accent} strokeWidth={2} />
          <Rect x={200} y={62} width={92} height={24} rx={6} fill={cardFill} stroke={accent} strokeWidth={2} />
          <Rect x={200} y={92} width={92} height={24} rx={6} fill={cardFill} stroke={accent} strokeWidth={2} />

          {/* Bottom barred boundary strip (no universal deadline / no local directory / source confidentiality) */}
          <Rect x={16} y={136} width={288} height={26} rx={8} fill={subtleWarn} stroke={muted} strokeWidth={2} strokeDasharray="5 3" />
          <Line x1={34} y1={149} x2={286} y2={149} stroke={muted} strokeWidth={2} strokeLinecap="round" />
        </G>
      );
    case 'm4-followup-continuity':
      return (
        <G>
          {/* Left: 5 coordinated follow-up dimension blocks */}
          <Rect x={16} y={22} width={110} height={18} rx={5} fill={softFill} stroke={accent} strokeWidth={2} />
          <Rect x={16} y={44} width={110} height={18} rx={5} fill={softFill} stroke={accent} strokeWidth={2} />
          <Rect x={16} y={66} width={110} height={18} rx={5} fill={softFill} stroke={accent} strokeWidth={2} />
          <Rect x={16} y={88} width={110} height={18} rx={5} fill={softFill} stroke={accent} strokeWidth={2} />
          <Rect x={16} y={110} width={110} height={18} rx={5} fill={softFill} stroke={accent} strokeWidth={2} />

          {/* Converging solid lines into clinician-defined plan */}
          <Line x1={126} y1={75} x2={168} y2={75} stroke={accent} strokeWidth={3} strokeLinecap="round" />
          <Polygon points="164,68 178,75 164,82" fill={accent} />

          {/* Right: Clinician-led continuity loop (schedule validation pending barrier) */}
          <Rect x={182} y={22} width={122} height={106} rx={12} fill={cardFill} stroke={stroke} strokeWidth={2.5} />
          <Circle cx={243} cy={62} r={22} fill={softFill} stroke={stroke} strokeWidth={2.5} />
          <Circle cx={243} cy={62} r={8} fill={accent} />
          <Line x1={202} y1={100} x2={284} y2={100} stroke={stroke} strokeWidth={2.5} strokeLinecap="round" />
          <Line x1={212} y1={112} x2={274} y2={112} stroke={muted} strokeWidth={2} strokeLinecap="round" />

          {/* Bottom barred shortcut: Feeling fine ≠ finished */}
          <Rect x={16} y={138} width={288} height={24} rx={8} fill={subtleWarn} stroke={muted} strokeWidth={2} strokeDasharray="5 3" />
          <Line x1={32} y1={145} x2={44} y2={157} stroke={muted} strokeWidth={2.5} strokeLinecap="round" />
          <Line x1={44} y1={145} x2={32} y2={157} stroke={muted} strokeWidth={2.5} strokeLinecap="round" />
          <Line x1={58} y1={150} x2={286} y2={150} stroke={muted} strokeWidth={2} strokeDasharray="4 3" />
        </G>
      );
    case 'm4-03-result-interpretation':
      return (
        <G>
          {/* Left: isolated result-at-one-moment card */}
          <Rect x={18} y={22} width={100} height={30} rx={8} fill={softFill} stroke={accent} strokeWidth={2.5} />
          <Circle cx={38} cy={37} r={8} fill={cardFill} stroke={accent} strokeWidth={2} />
          <Line x1={52} y1={33} x2={110} y2={33} stroke={stroke} strokeWidth={2} strokeLinecap="round" />
          <Line x1={32} y1={56} x2={86} y2={56} stroke={muted} strokeWidth={2} strokeLinecap="round" />

          {/* Center: worker-reported card (facts, sensation, reporting) */}
          <Rect x={18} y={72} width={100} height={50} rx={8} fill={cardFill} stroke={stroke} strokeWidth={2} />
          <Circle cx={38} cy={97} r={8} fill={softFill} stroke={stroke} strokeWidth={2} />
          <Line x1={52} y1={93} x2={110} y2={93} stroke={muted} strokeWidth={2} strokeLinecap="round" />

          {/* Center convergence arrow -> professional */}
          <Line x1={126} y1={47} x2={176} y2={47} stroke={accent} strokeWidth={3} strokeLinecap="round" />
          <Polygon points="172,41 188,47 172,53" fill={accent} />

          {/* Right: professional assessment panel */}
          <Rect x={194} y={22} width={108} height={94} rx={10} fill={cardFill} stroke={accent} strokeWidth={2.5} />
          <Circle cx={248} cy={44} r={14} fill={softFill} stroke={accent} strokeWidth={2} />
          <Line x1={234} y1={72} x2={286} y2={72} stroke={stroke} strokeWidth={2} strokeLinecap="round" />
          <Line x1={234} y1={92} x2={280} y2={92} stroke={muted} strokeWidth={2} strokeLinecap="round" />

          {/* Bottom barred shortcut: reassuring result ≠ follow-up complete */}
          <Rect x={18} y={138} width={288} height={24} rx={8} fill={subtleWarn} stroke={muted} strokeWidth={2} strokeDasharray="5 3" />
          <Line x1={32} y1={145} x2={44} y2={157} stroke={muted} strokeWidth={2.5} strokeLinecap="round" />
          <Line x1={44} y1={145} x2={32} y2={157} stroke={muted} strokeWidth={2.5} strokeLinecap="round" />
          <Line x1={58} y1={150} x2={286} y2={150} stroke={muted} strokeWidth={2} strokeDasharray="4 3" />
        </G>
      );
    case 'm4-04-professional-dialogue':
      return (
        <G>
          {/* Left: worker-reported card (circumstances, sensation, reporting) */}
          <Rect x={18} y={22} width={100} height={50} rx={8} fill={cardFill} stroke={stroke} strokeWidth={2} />
          <Circle cx={38} cy={47} r={8} fill={softFill} stroke={stroke} strokeWidth={2} />
          <Line x1={52} y1={43} x2={110} y2={43} stroke={muted} strokeWidth={2} strokeLinecap="round" />
          <Line x1={52} y1={60} x2={96} y2={60} stroke={muted} strokeWidth={2} strokeLinecap="round" />

          {/* Communication arrow: worker reports -> professional decides */}
          <Line x1={126} y1={47} x2={176} y2={47} stroke={accent} strokeWidth={3} strokeLinecap="round" />
          <Polygon points="172,41 188,47 172,53" fill={accent} />

          {/* Right: professional assessment and decision card */}
          <Rect x={194} y={22} width={108} height={94} rx={10} fill={cardFill} stroke={accent} strokeWidth={2.5} />
          <Circle cx={248} cy={44} r={14} fill={softFill} stroke={accent} strokeWidth={2} />
          <Line x1={234} y1={72} x2={286} y2={72} stroke={stroke} strokeWidth={2} strokeLinecap="round" />
          <Line x1={234} y1={92} x2={280} y2={92} stroke={muted} strokeWidth={2} strokeLinecap="round" />

          {/* Bottom barred shortcut: reassuring result ≠ follow-up complete */}
          <Rect x={18} y={138} width={288} height={24} rx={8} fill={subtleWarn} stroke={muted} strokeWidth={2} strokeDasharray="5 3" />
          <Line x1={32} y1={145} x2={44} y2={157} stroke={muted} strokeWidth={2.5} strokeLinecap="round" />
          <Line x1={44} y1={145} x2={32} y2={157} stroke={muted} strokeWidth={2.5} strokeLinecap="round" />
          <Line x1={58} y1={150} x2={286} y2={150} stroke={muted} strokeWidth={2} strokeDasharray="4 3" />
        </G>
      );
    case 'm4-followup-dimensions':
      return (
        <G>
          {/* Dashed mutual-influence ring: dimensions connected without a fixed sequence */}
          <Circle cx={160} cy={90} r={64} fill="none" stroke={muted} strokeWidth={1.5} strokeDasharray="4 4" />

          {/* Two-way arrowheads between neighbouring dimensions (no imposed order) */}
          <Polygon points="204.1,42.9 200.9,36.3 196.8,41.9" fill={accent} />
          <Polygon points="191.1,33.5 198.5,34.5 194.3,40.2" fill={accent} />
          <Polygon points="218.4,117.4 223.7,112.3 217.1,110.1" fill={accent} />
          <Polygon points="223.3,102.2 224.7,109.4 218,107.3" fill={accent} />
          <Polygon points="152,154 158.5,157.5 158.5,150.5" fill={accent} />
          <Polygon points="168,154 161.5,157.5 161.5,150.5" fill={accent} />
          <Polygon points="96.7,102.2 95.3,109.4 102,107.3" fill={accent} />
          <Polygon points="101.6,117.4 96.3,112.3 102.9,110.1" fill={accent} />
          <Polygon points="128.9,33.5 121.5,34.5 125.7,40.2" fill={accent} />
          <Polygon points="115.9,42.9 119.1,36.3 123.2,41.9" fill={accent} />

          {/* Five complementary dimension blocks on the ring */}
          <Rect x={140} y={17} width={40} height={18} rx={5} fill={softFill} stroke={accent} strokeWidth={2} />
          <Rect x={201} y={61} width={40} height={18} rx={5} fill={softFill} stroke={accent} strokeWidth={2} />
          <Rect x={178} y={133} width={40} height={18} rx={5} fill={softFill} stroke={accent} strokeWidth={2} />
          <Rect x={102} y={133} width={40} height={18} rx={5} fill={softFill} stroke={accent} strokeWidth={2} />
          <Rect x={79} y={61} width={40} height={18} rx={5} fill={softFill} stroke={accent} strokeWidth={2} />

          {/* Cross-cutting adaptation spokes reaching every dimension */}
          <Line x1={160} y1={63} x2={160} y2={53} stroke={accent} strokeWidth={2} strokeLinecap="round" />
          <Line x1={185.7} y1={81.7} x2={195.2} y2={78.6} stroke={accent} strokeWidth={2} strokeLinecap="round" />
          <Line x1={175.9} y1={111.8} x2={181.7} y2={119.9} stroke={accent} strokeWidth={2} strokeLinecap="round" />
          <Line x1={144.1} y1={111.8} x2={138.3} y2={119.9} stroke={accent} strokeWidth={2} strokeLinecap="round" />
          <Line x1={134.3} y1={81.7} x2={124.8} y2={78.6} stroke={accent} strokeWidth={2} strokeLinecap="round" />

          {/* Central adaptation note (cross-cutting, not a sixth dimension) */}
          <Circle cx={160} cy={90} r={24} fill={cardFill} stroke={stroke} strokeWidth={2.5} />
          <Line x1={146} y1={82} x2={174} y2={82} stroke={muted} strokeWidth={2} strokeLinecap="round" />
          <Circle cx={153} cy={82} r={2.6} fill={accent} />
          <Line x1={146} y1={90} x2={174} y2={90} stroke={muted} strokeWidth={2} strokeLinecap="round" />
          <Circle cx={167} cy={90} r={2.6} fill={accent} />
          <Line x1={146} y1={98} x2={174} y2={98} stroke={muted} strokeWidth={2} strokeLinecap="round" />
          <Circle cx={157} cy={98} r={2.6} fill={accent} />
        </G>
      );
    case 'hand-hygiene':
      return (
        <G>
          <Rect x={86} y={42} width={54} height={96} rx={18} fill={cardFill} stroke={stroke} strokeWidth={2.5} />
          <Rect x={180} y={42} width={54} height={96} rx={18} fill={cardFill} stroke={stroke} strokeWidth={2.5} />
          <Circle cx={160} cy={90} r={22} fill={softFill} stroke={accent} strokeWidth={2.5} />
          <Line x1={144} y1={90} x2={176} y2={90} stroke={accent} strokeWidth={2.5} strokeLinecap="round" />
        </G>
      );
  }
}

export const AcademyStaticImageView: React.FC<AcademyStaticImageViewProps> = ({
  section,
  locale,
  direction,
}) => {
  const palette = useAesThemePalette();
  const altText = localizedAcademyText(section.altText, locale);
  const caption = localizedAcademyText(section.caption, locale);
  const resolved = section.status === 'published' && altText
    ? resolveLocalAcademyStaticImageAsset(section.assetReference)
    : null;

  const fallbackNode = (
    <View
      style={[styles.fallbackBox, { backgroundColor: palette.surfaceSubdued, borderColor: palette.borderSubdued }]}
      accessible
      accessibilityRole="image"
      accessibilityLabel={
        altText
          ? `${altText}. ${t('academy.section.imageUnavailable', locale)}`
          : t('academy.section.imageUnavailable', locale)
      }
      testID={`academy-image-unavailable-${section.id}`}
    >
      <AppIcon name="info" size={24} color={palette.textSecondary} decorative />
      <AppText tone="secondary" style={[styles.fallbackText, getAcademyTextLayout(direction)]}>
        {t('academy.section.imageUnavailable', locale)}
      </AppText>
      {caption ? (
        <AppText variant="metadata" tone="secondary" style={getAcademyTextLayout(direction)}>
          {caption}
        </AppText>
      ) : null}
    </View>
  );

  if (!resolved) {
    return fallbackNode;
  }

  const legendItems = VISUAL_LEGEND_ITEMS[resolved.kind] ?? [];
  const rowDirection = getLayoutRowDirection(direction);

  return (
    <View style={styles.container} testID={`academy-image-${section.id}`}>
      <StaticSvgErrorBoundary fallback={fallbackNode}>
        <View
          style={[
            styles.svgFrame,
            { backgroundColor: palette.surfaceSubdued, borderColor: palette.borderSubdued },
          ]}
          accessible
          accessibilityRole="image"
          accessibilityLabel={altText}
          testID={`academy-image-svg-${resolved.kind}-${section.id}`}
        >
          <Svg
            viewBox="0 0 320 180"
            width="100%"
            height="100%"
            preserveAspectRatio="xMidYMid meet"
          >
            {renderArtworkPrimitives(resolved.kind, palette)}
          </Svg>
        </View>
      </StaticSvgErrorBoundary>
      {legendItems.length > 0 ? (
        <View style={styles.legendList} testID={`academy-image-legend-${section.id}`}>
          {legendItems.map((item, index) => {
            const labelText = localizedAcademyText(item.text, locale);
            if (!labelText) return null;
            const markerColor = item.emphasis === 'accent'
              ? palette.accentGreen
              : item.emphasis === 'muted'
                ? palette.textSecondary
                : palette.primaryAction;
            return (
              <View
                key={`${section.id}-legend-${index}`}
                style={[
                  styles.legendRow,
                  {
                    flexDirection: rowDirection,
                    backgroundColor: palette.surface,
                    borderColor: palette.borderSubdued,
                  },
                ]}
              >
                <View style={[styles.legendMarkerBadge, { borderColor: markerColor }]}>
                  <AppText variant="metadata" style={[styles.legendMarkerText, { color: markerColor }]}>
                    {item.marker}
                  </AppText>
                </View>
                <AppText
                  variant="metadata"
                  tone="primary"
                  style={[styles.legendText, getAcademyTextLayout(direction)]}
                >
                  {labelText}
                </AppText>
              </View>
            );
          })}
        </View>
      ) : null}
      {caption ? (
        <AppText
          variant="metadata"
          tone="secondary"
          style={[styles.caption, getAcademyTextLayout(direction)]}
          testID={`academy-image-caption-${section.id}`}
        >
          {caption}
        </AppText>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    gap: 8,
  },
  svgFrame: {
    width: '100%',
    aspectRatio: 16 / 9,
    maxHeight: 220,
    borderWidth: 1,
    borderRadius: 12,
    overflow: 'hidden',
    padding: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  caption: {
    lineHeight: 20,
  },
  legendList: {
    gap: 6,
  },
  legendRow: {
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderWidth: 1,
    borderRadius: 8,
  },
  legendMarkerBadge: {
    minWidth: 26,
    height: 22,
    paddingHorizontal: 5,
    borderWidth: 1.5,
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },
  legendMarkerText: {
    fontWeight: '700',
    fontSize: 12,
    textAlign: 'center',
  },
  legendText: {
    flex: 1,
    lineHeight: 19,
  },
  fallbackBox: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    minHeight: 112,
    padding: 18,
    borderWidth: 1,
    borderRadius: 12,
  },
  fallbackText: {
    fontSize: 16,
    lineHeight: 24,
    textAlign: 'center',
  },
});
