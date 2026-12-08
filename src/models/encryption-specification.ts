import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EncryptionSpecification = {
  /**
   * The encryption option specified for the table. You can choose one of the following KMS keys
   * (KMS keys): type:AWS_OWNED_KMS_KEY - This key is owned by Amazon Keyspaces.
   * type:CUSTOMER_MANAGED_KMS_KEY - This key is stored in your account and is created, owned, and
   * managed by you. This option requires the kms_key_identifier of the KMS key in Amazon Resource
   * Name (ARN) format as input. The default is type:AWS_OWNED_KMS_KEY. For more information, see
   * Encryption at rest in the Amazon Keyspaces Developer Guide.
   */
  type: string;
  /**
   * The Amazon Resource Name (ARN) of the customer managed KMS key, for example
   * kms_key_identifier:ARN.
   */
  kmsKeyIdentifier?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const encryptionSpecificationSchema: Schema<EncryptionSpecification> =
  s.object<EncryptionSpecification>(
    {
      type: s.string(),
      kmsKeyIdentifier: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
