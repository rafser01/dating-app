import AsyncStorage from '@react-native-async-storage/async-storage'
import { Platform } from 'react-native'

class StorageHandler {
  /**
   * Loads a string from storage.
   *
   * @param key The key to fetch.
   */
  async getString(key: string): Promise<string | null> {
    try {
      return await AsyncStorage.getItem(key)
    } catch {
      // not sure why this would fail... even reading the RN docs I'm unclear
      return null
    }
  }

  /**
   * Saves a string to storage.
   *
   * @param key The key to fetch.
   * @param value The value to store.
   */
  async setString(key: string, value: string): Promise<boolean> {
    try {
      await AsyncStorage.setItem(key, value)
      return true
    } catch {
      return false
    }
  }

  /**
   * Loads something from storage and runs it thru JSON.parse.
   *
   * @param key The key to fetch.
   */
  async getObject<T>(key: string): Promise<T | null> {
    try {
      const data = await AsyncStorage.getItem(key)
      if (!data) return null
      return JSON.parse(data) as T
    } catch {
      return null
    }
  }

  /**
   * Saves an object to storage.
   *
   * @param key The key to fetch.
   * @param value The value to store.
   */
  async setObject<T>(key: string, value: T): Promise<boolean> {
    try {
      await AsyncStorage.setItem(key, JSON.stringify(value))
      return true
    } catch {
      return false
    }
  }

  /**
   * Removes something from storage.
   *
   * @param key The key to kill.
   */
  async remove(key: string): Promise<boolean> {
    try {
      await AsyncStorage.removeItem(key)
      return true
    } catch {
      return false
    }
  }

  /**
   * Burn it all to the ground.
   */
  async clear(): Promise<boolean> {
    try {
      const asyncStorageKeys = await AsyncStorage.getAllKeys()
      if (asyncStorageKeys.length > 0) {
        if (Platform.OS === 'android') {
          await AsyncStorage.clear()
        }
        if (Platform.OS === 'ios') {
          // on iOS, async storage.clear sometimes does not works
          await AsyncStorage.multiRemove(asyncStorageKeys)
        }
      }
      return true
    } catch {
      return false
    }
  }
}

export const storage = new StorageHandler()
