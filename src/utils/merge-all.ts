import {mergeAll as ramdaMergeAll, flatten} from 'ramda'

export const mergeAll = (...objects: Object[]): Object => {
  objects = flatten(objects)
  if (objects) {
    return ramdaMergeAll(objects)
  }

  return {}
}
