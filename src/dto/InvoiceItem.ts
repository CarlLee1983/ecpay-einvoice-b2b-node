import { EcPayError } from '../errors/EcPayError'
import { Item } from '../interfaces/Item'

export class InvoiceItem implements Item {
  /** 商品名稱 */
  private itemName: string
  /** 商品數量 */
  private itemCount: number
  /** 商品單位 */
  private itemWord: string
  /** 商品單價 */
  private itemPrice: number
  /** 商品合計 */
  private itemAmount: number
  /** 商品稅額 */
  private itemTax?: number

  constructor(
    itemName: string,
    itemCount: number,
    itemWord: string,
    itemPrice: number,
    itemAmount: number,
    itemTax?: number
  ) {
    this.itemName = this.validateItemName(itemName)
    this.itemCount = this.validateItemCount(itemCount)
    this.itemWord = this.validateItemWord(itemWord)
    this.itemPrice = itemPrice
    this.itemAmount = itemAmount
    this.itemTax = itemTax
  }

  private validateItemName(name: string): string {
    const trimmed = name.trim()
    if (!trimmed) throw new EcPayError('ItemName cannot be empty.')
    if (trimmed.length > 256) throw new EcPayError('ItemName cannot exceed 256 characters.')
    return trimmed
  }

  private validateItemCount(count: number): number {
    if (count <= 0) throw new EcPayError('ItemCount must be greater than 0.')
    return count
  }

  private validateItemWord(word: string): string {
    const trimmed = word.trim()
    if (!trimmed) throw new EcPayError('ItemWord cannot be empty.')
    if (trimmed.length > 6) throw new EcPayError('ItemWord cannot exceed 6 characters.')
    return trimmed
  }

  public toPayload(): Record<string, any> {
    const payload: Record<string, any> = {
      ItemName: this.itemName,
      ItemCount: this.itemCount,
      ItemWord: this.itemWord,
      ItemPrice: this.itemPrice,
      ItemAmount: this.itemAmount,
    }

    if (this.itemTax !== undefined) {
      payload.ItemTax = this.itemTax
    }

    return payload
  }
}
