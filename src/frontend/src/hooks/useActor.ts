import { useActor as useActorCore } from "@caffeineai/core-infrastructure";
import { createActor } from "../backend";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type AnyActor = any;

export function useActor() {
  // createActor is typed as createActorFunction but backend interface is empty.
  // We cast to allow actor method calls that exist at runtime.
  return useActorCore<AnyActor>(
    createActor as Parameters<typeof useActorCore<AnyActor>>[0],
  );
}
