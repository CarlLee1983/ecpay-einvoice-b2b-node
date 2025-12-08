/**
 * 特種稅額類別
 */
export enum SpecialTaxType {
  /** 夜總會、有乘人服務之茶室、咖啡廳、酒家及酒吧 - 稅率 25% */
  Nightclub25 = '1',
  /** 高爾夫球場 - 稅率 10% */
  Golf10 = '2',
  /** 保齡球館 - 稅率 15% */
  Bowling15 = '3',
  /** 撞球場 - 稅率 15% */
  Billiards15 = '4',
  /** 其他（限銀行業、保險業、證券期貨金融業等） - 稅率 2% */
  Financial2 = '5',
}

export function getSpecialTaxRate(type: SpecialTaxType): number {
  switch (type) {
    case SpecialTaxType.Nightclub25:
      return 0.25
    case SpecialTaxType.Golf10:
      return 0.1
    case SpecialTaxType.Bowling15:
      return 0.15
    case SpecialTaxType.Billiards15:
      return 0.15
    case SpecialTaxType.Financial2:
      return 0.02
    default:
      return 0
  }
}

export function getSpecialTaxRatePercent(type: SpecialTaxType): number {
  return Math.round(getSpecialTaxRate(type) * 100)
}
