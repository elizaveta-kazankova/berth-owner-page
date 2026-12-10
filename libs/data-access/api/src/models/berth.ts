import { Expose, Transform, Type } from 'class-transformer';
import { BaseEntity } from '../entity';
import { Media } from './user';

export class Currency extends BaseEntity {
  @Expose()
  public code?: string;

  constructor(model: Partial<Currency> = {}) {
    super(model);
    Object.assign(this, model);
  }
}

export class BerthPrice extends BaseEntity {
  @Expose({ name: 'cost_per_day' })
  @Transform(({ value }) => Number(value) || null)
  public costPerDay?: number | null;

  @Expose({ name: 'cost_per_hour' })
  @Transform(({ value }) => Number(value) || null)
  public costPerHour?: number | null;

  @Expose()
  @Type(() => Currency)
  public currency?: Currency;

  constructor(model: Partial<BerthPrice> = {}) {
    super(model);
    Object.assign(this, model);
  }
}

export class BerthType extends BaseEntity {
  @Expose({ name: 'name_translation' })
  public translatedName?: string;

  constructor(model: Partial<BerthType> = {}) {
    super(model);
    Object.assign(this, model);
  }
}

export class Marina extends BaseEntity {
  @Expose()
  public name?: string;

  constructor(model: Partial<Marina> = {}) {
    super(model);
    Object.assign(this, model);
  }
}

export class BerthPhoto extends BaseEntity {
  @Expose()
  @Type(() => Media)
  public media?: Media;

  constructor(model: Partial<BerthPhoto> = {}) {
    super(model);
    Object.assign(this, model);
  }
}

/**
 * Trimmed to the fields the berth card on this page actually renders.
 * The production model carries the full vessel-constraint and booking rule set.
 */
export class Berth extends BaseEntity {
  @Expose()
  public name?: string;

  @Expose({ name: 'identification_number' })
  public identificationNumber?: string;

  @Expose({ name: 'is_available_for_booking' })
  public isAvailableForBooking?: boolean;

  @Expose({ name: 'owner_id' })
  public ownerID?: number;

  @Expose()
  @Transform(({ value }) => Number(value) || 0)
  public rating?: number;

  @Expose({ name: 'berth_type' })
  @Type(() => BerthType)
  public type?: BerthType;

  @Expose()
  @Type(() => Marina)
  public marina?: Marina;

  @Expose({ name: 'berth_prices' })
  @Type(() => BerthPrice)
  public prices?: Array<BerthPrice>;

  @Expose()
  @Type(() => BerthPhoto)
  public photos?: Array<BerthPhoto>;

  public get coverMedia(): Media | undefined {
    return this.photos?.find((photo) => photo.media?.link)?.media;
  }

  constructor(model: Partial<Berth> = {}) {
    super(model);
    Object.assign(this, model);
  }
}
