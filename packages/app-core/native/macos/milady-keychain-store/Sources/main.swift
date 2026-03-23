// milady-keychain-store — minimal macOS Keychain writer for Milady (Node/Bun API).
//
// WHY this tool exists:
//   `security add-generic-password -w <secret>` places <secret> on the process argv, visible via `ps`.
//   Wallet keys must not use that path. This executable takes service + account on argv (identifiers
//   only) and reads the secret as one UTF-8 line on stdin, then SecItemDelete + SecItemAdd.
// WHY SecItemDelete before Add:
//   Generic password items are upserted by replacing the existing item for the same service/account.
// WHY kSecAttrAccessibleAfterFirstUnlock:
//   Typical for non-background user apps: item is unavailable before first unlock, then available
//   without prompting on every access (TCC still applies for other operations as configured by OS).

import Foundation
import Security

guard CommandLine.arguments.count == 3 else {
  fputs(
    "usage: milady-keychain-store <service> <account>\n(reads one-line secret from stdin)\n",
    stderr,
  )
  exit(2)
}

let service = CommandLine.arguments[1]
let account = CommandLine.arguments[2]

guard let secretLine = readLine(strippingNewline: true), !secretLine.isEmpty else {
  fputs("missing stdin secret\n", stderr)
  exit(2)
}

guard let secretData = secretLine.data(using: .utf8) else {
  fputs("invalid utf-8 secret\n", stderr)
  exit(2)
}

let deleteQuery: [String: Any] = [
  kSecClass as String: kSecClassGenericPassword,
  kSecAttrService as String: service,
  kSecAttrAccount as String: account,
]
SecItemDelete(deleteQuery as CFDictionary)

let addQuery: [String: Any] = [
  kSecClass as String: kSecClassGenericPassword,
  kSecAttrService as String: service,
  kSecAttrAccount as String: account,
  kSecValueData as String: secretData,
  kSecAttrAccessible as String: kSecAttrAccessibleAfterFirstUnlock,
]

let status = SecItemAdd(addQuery as CFDictionary, nil)
guard status == errSecSuccess else {
  fputs("SecItemAdd failed: OSStatus(\(status))\n", stderr)
  exit(1)
}
