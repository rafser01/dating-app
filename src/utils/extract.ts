import _ from 'lodash'

/**
 * A generic function to safely access a nested property within an object.
 * If the property exists, its value is returned; otherwise, a default value is returned.
 *
 * @param source The source object from which to retrieve the property.
 * @param path The path to the property, expressed as an array of strings.
 * @param defaultValue The default value to return if the property is not found.
 * @returns The value of the property if it exists, otherwise the default value.
 */
export function getNestedProperty<T, Default>(
  source: T | undefined,
  path: string,
  defaultValue: Default
): Default {
  if (!source) return defaultValue
  if (!path) return defaultValue
  const result = _.get(source, path, defaultValue)

  return result
}

/**
 * Evaluates if the first argument is a valid array and if the second argument (index) is a valid index within that array.
 * Returns `true` if the first argument is a valid array and the index is within bounds.
 * Returns `false` if the first argument is not a valid array, the index is out of bounds, or the index is undefined.
 *
 * @param arg The argument to check if it's a valid array.
 * @param index The index to check within the array.
 * @returns {boolean} True if the argument is a valid array and the index is within bounds, otherwise false.
 */
export function isArrayValidAndIndexInBounds(
  arg: unknown,
  index: number
): boolean {
  if (
    !_.isArray(arg) ||
    index === undefined ||
    !_.inRange(index, 0, arg.length)
  ) {
    return false
  }
  return true
}
