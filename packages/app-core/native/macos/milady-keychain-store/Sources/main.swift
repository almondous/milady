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
