import { createProductionContactHandler } from "../server/contact/create-production-handler"

const handleContact = createProductionContactHandler()

export function POST(request: Request): Promise<Response> {
  return handleContact(request)
}
