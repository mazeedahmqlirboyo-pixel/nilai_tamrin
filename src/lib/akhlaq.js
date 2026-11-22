export const AKHLAQ_MAPEL = 'Akhlaq';

export const AKHLAQ_OPTIONS = [
  {
    value: 'جيد',
    label: 'جيد',
    latin: 'Jayyid',
    meaning: 'Baik',
  },
  {
    value: 'متوسط',
    label: 'متوسط',
    latin: 'Mutawassith',
    meaning: 'Cukup',
  },
  {
    value: 'رضيء',
    label: 'رضيء',
    latin: "Rodi'",
    meaning: 'Kurang',
  },
];

/**
 * Mengecek apakah nama mata pelajaran adalah "Akhlaq" (predikat Arab),
 * bukan kitab "Akhlaq Lil Banat" yang menggunakan nilai angka 0-10.
 */
export function isAkhlaqMapel(mapelName) {
  if (!mapelName) return false;
  const normalized = String(mapelName).trim().toLowerCase();
  return normalized === 'akhlaq' || normalized === 'akhlak';
}

/**
 * Mengecek apakah suatu string merupakan salah satu predikat Akhlaq.
 */
export function isAkhlaqPredicate(val) {
  if (!val) return false;
  const trimmed = String(val).trim();
  return ['جيد', 'متوسط', 'رضيء', 'رديء'].includes(trimmed);
}

/**
 * Menormalkan input predikat Akhlaq (dari input maupun Excel, baik Arab maupun Latin)
 * menjadi 'جيد', 'متوسط', atau 'رضيء'.
 */
export function normalizeAkhlaqValue(rawVal) {
  if (rawVal === undefined || rawVal === null) return '';
  const str = String(rawVal).trim();
  const lower = str.toLowerCase();

  if (str === 'جيد' || lower === 'jayyid' || lower === 'jayid' || lower === 'baik') {
    return 'جيد';
  }
  if (
    str === 'متوسط' ||
    lower === 'mutawassith' ||
    lower === 'mutawasit' ||
    lower === 'mutawassit' ||
    lower === 'mutawasith' ||
    lower === 'cukup'
  ) {
    return 'متوسط';
  }
  if (
    str === 'رضيء' ||
    str === 'رديء' ||
    lower === 'rodi' ||
    lower === "rodi'" ||
    lower === 'radi' ||
    lower === 'kurang'
  ) {
    return 'رضيء';
  }

  return str;
}
