import { axios } from '../axios'
import { UpsertGradeRequest, UpsertGradeResponse } from './grade.types'

class GradeService {
  upsertGrade = async (
    body: UpsertGradeRequest
  ): Promise<UpsertGradeResponse> => {
    const res = await axios.post('/grades',  body )
    return res.data.data
  }
}

export default new GradeService()
