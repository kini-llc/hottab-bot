import type { ThoughtItem } from '@/app/components/chat/type'
import type { VisionFile } from '@/types/app'

export const sortAgentSorts = (list: ThoughtItem[]) => {
  if (!list) { return list }
  if (list.some(item => item.position === undefined)) { return list }
  const temp = [...list]
  temp.sort((a, b) => a.position - b.position)
  return temp
}

export const addFileInfos = (list: ThoughtItem[], messageFiles: VisionFile[]) => {
  if (!list || !messageFiles) { return list }

  // Create a Map for O(1) lookup instead of O(n) find operations
  const fileMap = new Map(messageFiles.map(file => [file.id, file]))

  return list.map((item) => {
    if (item.files && item.files?.length > 0) {
      return {
        ...item,
        message_files: item.files.map(fileId => fileMap.get(fileId)).filter(Boolean) as VisionFile[],
      }
    }
    return item
  })
}
