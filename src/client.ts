import { buildAuthSchemes, type AuthSchemes } from "./auth-schemes.js";
import type { ClientOptions } from "./client-options.js";
import { buildCoreClientOptions } from "./core/client-options.js";
import { RawClient } from "./core/raw-client.js";
import * as host from "./core/runtime-environment.js";
import * as s from "./core/validation/index.js";
import { Keyspaces } from "./resources/keyspaces.js";
import { Operations } from "./resources/operations.js";
import { Tables } from "./resources/tables.js";
import { TypeApi } from "./resources/type-api.js";
import { buildServers, type Servers } from "./servers.js";

/**
 * Generated from AWS's published Smithy model for Amazon Keyspaces. 5 operation(s).
 */
export class AmazonKeyspacesClient {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;
  #keyspaces?: Keyspaces;
  #operations?: Operations;
  #tables?: Tables;
  #typeApi?: TypeApi;

  constructor(options: ClientOptions = {}) {
    this.#rawClient = new RawClient({
      ...buildCoreClientOptions(options, "AMAZON_KEYSPACES_LOG"),
      defaultHeaders: [
        { name: "User-Agent", value: "AmazonKeyspacesClient/0.1.0 TypeScript", schema: s.string() },
        { name: "X-APIMatic-Lang", value: "TypeScript", schema: s.string() },
        { name: "X-APIMatic-Package-Version", value: "0.1.0", schema: s.string() },
        { name: "X-APIMatic-Gen-Version", value: "4.0.0", schema: s.string() },
        { name: "X-APIMatic-OS", value: host.operatingSystem(), schema: s.optional(s.string()) },
        { name: "X-APIMatic-Runtime", value: host.runtimeDescription(), schema: s.optional(s.string()) },
      ],
      defaultQuery: [],
      defaultPathParams: [],
    });

    this.#servers = buildServers(options);

    this.#auth = buildAuthSchemes(options);
  }

  get keyspaces(): Keyspaces {
    return (this.#keyspaces ??= new Keyspaces(this.#rawClient, this.#servers, this.#auth));
  }

  get operations(): Operations {
    return (this.#operations ??= new Operations(this.#rawClient, this.#servers, this.#auth));
  }

  get tables(): Tables {
    return (this.#tables ??= new Tables(this.#rawClient, this.#servers, this.#auth));
  }

  get typeApi(): TypeApi {
    return (this.#typeApi ??= new TypeApi(this.#rawClient, this.#servers, this.#auth));
  }
}
