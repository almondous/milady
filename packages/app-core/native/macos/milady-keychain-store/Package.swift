// swift-tools-version: 5.9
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
