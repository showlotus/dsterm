import { Effect } from "effect"
import { HttpApiBuilder } from "effect/http-api"
import { Api } from "../api"
import { response } from "../location"

export const FlagHandler = HttpApiBuilder.group(Api, "server.flag", (handlers) =>
  handlers.handle(
    "experimental.flag.get",
    Effect.fn("server.flag.get")(function* () {
      return yield* response(Effect.succeed({}))
    }),
  ),
)
