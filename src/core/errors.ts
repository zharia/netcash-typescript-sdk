/** Safe SDK errors. Never include secrets or raw callback bodies. */
export class NetcashSdkError extends Error {
  readonly code: string;

  constructor(message: string, code: string, options?: ErrorOptions) {
    super(message, options);
    this.name = new.target.name;
    this.code = code;
  }
}

export class NetcashValidationError extends NetcashSdkError {
  readonly fieldPaths: readonly string[];

  constructor(fieldPaths: readonly string[]) {
    super('One or more input fields are invalid.', 'NETCASH_VALIDATION');
    this.fieldPaths = Object.freeze([...fieldPaths]);
  }
}

export class NetcashParseError extends NetcashSdkError {
  constructor() {
    super('The supplied Netcash payload could not be parsed.', 'NETCASH_PARSE');
  }
}

export class NetcashContractError extends NetcashSdkError {
  constructor(message = 'A Netcash contract invariant was violated.') {
    super(message, 'NETCASH_CONTRACT');
  }
}
