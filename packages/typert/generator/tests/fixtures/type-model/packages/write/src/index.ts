import { Service } from '@code-aio/cordis'

/** Service whose public annotations are intentionally absent. */
export class WritableService extends Service {
  value = 1

  echo(input = 'value') {
    return input
  }
}

declare module '@code-aio/cordis' {
  interface Context {
    writable: WritableService
  }
}

export default WritableService
