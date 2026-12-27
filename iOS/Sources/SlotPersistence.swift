import Foundation

/// 号位快照：用于 slot >= 2 的 nonPersistent 数据仓落盘恢复。
struct CookieRecord: Codable {
    var name: String
    var value: String
    var domain: String
    var path: String
    var expires: Double?
    var secure: Bool
    var httpOnly: Bool
}

struct SlotSnapshot: Codable {
    var cookies: [CookieRecord] = []
    var localStorage: [String: String] = [:]
}

/// 存放位置：~/Library/Application Support/JHXSlots/slotN.json
enum SlotPersistence {
    private static var directory: URL {
        let base = FileManager.default.urls(for: .applicationSupportDirectory, in: .userDomainMask)[0]
        let dir = base.appendingPathComponent("JHXSlots", isDirectory: true)
        try? FileManager.default.createDirectory(at: dir, withIntermediateDirectories: true)
        return dir
    }

    private static func fileURL(slot: Int) -> URL {
        directory.appendingPathComponent("slot\(slot).json")
    }

    static func load(slot: Int) -> SlotSnapshot? {
        guard let data = try? Data(contentsOf: fileURL(slot: slot)) else { return nil }
        return try? JSONDecoder().decode(SlotSnapshot.self, from: data)
    }

    static func save(_ snapshot: SlotSnapshot, slot: Int) {
        guard let data = try? JSONEncoder().encode(snapshot) else { return }
        try? data.write(to: fileURL(slot: slot), options: .atomic)
    }

    static func remove(slot: Int) {
        try? FileManager.default.removeItem(at: fileURL(slot: slot))
    }
}
