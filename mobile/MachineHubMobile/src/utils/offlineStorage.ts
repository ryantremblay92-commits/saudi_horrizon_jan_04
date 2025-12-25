import AsyncStorage from '@react-native-async-storage/async-storage';
import NetInfo from '@react-native-community/netinfo';

export class OfflineManager {
  static async isOnline(): Promise<boolean> {
    const state = await NetInfo.fetch();
    return state.isConnected ?? false;
  }

  static async queueRequest(endpoint: string, data: any) {
    const queue = await this.getRequestQueue();
    queue.push({ endpoint, data, timestamp: Date.now() });
    await AsyncStorage.setItem('offlineQueue', JSON.stringify(queue));
  }

  static async processQueue() {
    if (!(await this.isOnline())) return;

    const queue = await this.getRequestQueue();
    for (const request of queue) {
      try {
        await fetch(request.endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(request.data)
        });
      } catch (error) {
        console.error('Failed to sync request:', error);
      }
    }
    await AsyncStorage.removeItem('offlineQueue');
  }

  private static async getRequestQueue() {
    const queue = await AsyncStorage.getItem('offlineQueue');
    return queue ? JSON.parse(queue) : [];
  }
}