import { PermissionHandler } from '../../utils/permission-handler'

export const requestMediaLibraryPermission = async () => {
  const isGranted =
    await PermissionHandler.requestMediaLibraryPermissionsAsync()
  if (!isGranted) {
    alert('Sorry, we need camera roll permissions to make this work!')
  }

  return isGranted
}
