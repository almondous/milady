// swift-tools-version: 5.9
// Milady: SwiftPM package for the milady-keychain-store helper (see Sources/main.swift for WHY).
import PackageDescription

let package = Package(
  name: "milady-keychain-store",
  platforms: [.macOS(.v13)],
  targets: [
    .executableTarget(
      name: "milady-keychain-store",
      path: "Sources"
    ),
  ]
)
