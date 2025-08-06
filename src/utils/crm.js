import { BRAND, CRM_URL } from '@utils/api'
import axios from "axios"

export const createLeadOnCRM = async data => {
    await axios.post(`${CRM_URL}/brands/${BRAND}/rest-api`, {
        ...data,
        campaign: 'Content Writing',
        service: 'Content Writing',
    })
}
