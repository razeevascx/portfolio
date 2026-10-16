type NfcReader = {
  write(
    message: { records: { recordType: "url"; data: string }[] },
    options: { signal: AbortSignal },
  ): Promise<void>;
};

type NfcEnvironment = {
  isSecureContext?: boolean;
  NDEFReader?: unknown;
};

export function getNfcReader(environment: NfcEnvironment = globalThis) {
  const Reader = environment.NDEFReader;
  if (
    environment.isSecureContext &&
    typeof Reader === "function" &&
    typeof Reader.prototype?.write === "function"
  ) {
    return Reader as new () => NfcReader;
  }
  return undefined;
}
