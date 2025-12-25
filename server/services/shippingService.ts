import { Shippo } from 'shippo';

const shippoClient = new Shippo(process.env.SHIPPO_API_KEY!);

export interface ShippingRate {
  carrier: string;
  service: string;
  cost: number;
  estimatedDays: number;
  trackingNumber?: string;
}

export interface ShippingAddress {
  name: string;
  company?: string;
  street1: string;
  street2?: string;
  city: string;
  state: string;
  zip: string;
  country: string;
  phone?: string;
  email?: string;
}

export class ShippingService {
  static async getRates(
    fromAddress: ShippingAddress,
    toAddress: ShippingAddress,
    parcel: { length: number; width: number; height: number; weight: number }
  ): Promise<ShippingRate[]> {
    try {
      const shipment = await shippoClient.shipment.create({
        address_from: fromAddress,
        address_to: toAddress,
        parcels: [parcel],
        async: false
      });

      return shipment.rates.map((rate: any) => ({
        carrier: rate.provider,
        service: rate.servicelevel.name,
        cost: parseFloat(rate.amount),
        estimatedDays: rate.estimated_days || 0
      }));
    } catch (error) {
      console.error('Shipping rate calculation failed:', error);
      throw new Error('Unable to calculate shipping rates');
    }
  }

  static async createLabel(
    fromAddress: ShippingAddress,
    toAddress: ShippingAddress,
    parcel: any,
    rateId: string
  ): Promise<{ trackingNumber: string; labelUrl: string }> {
    try {
      const transaction = await shippoClient.transaction.create({
        rate: rateId,
        label_file_type: 'PDF',
        async: false
      });

      return {
        trackingNumber: transaction.tracking_number,
        labelUrl: transaction.label_url
      };
    } catch (error) {
      console.error('Label creation failed:', error);
      throw new Error('Unable to create shipping label');
    }
  }

  static async trackPackage(trackingNumber: string, carrier: string) {
    try {
      const tracking = await shippoClient.track.getStatus(carrier.toLowerCase(), trackingNumber);
      return {
        status: tracking.tracking_status?.status,
        statusDetails: tracking.tracking_status?.status_details,
        estimatedDelivery: tracking.eta,
        trackingHistory: tracking.tracking_history
      };
    } catch (error) {
      console.error('Tracking failed:', error);
      throw new Error('Unable to track package');
    }
  }
}