/** Resolvable stand-in for the generated `./remote` contribution when this package has no built `lib/`. */
import type { TypertRemoteContribution } from '@code-aio/code-aio-typert-protocol'

const contribution: TypertRemoteContribution = { package: '@code-aio/code-aio-api-llama-cpp-controller', descriptors: [] }
export default contribution
