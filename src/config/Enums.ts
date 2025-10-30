// Const enums for user roles and approval statuses
enum UserRole {
    Admin,
    User,   
    Unregistered
}

enum ApprovalStatus {
    Pending,
    Approved,
    Rejected,
    NotApplied
}

enum ApprovalType{
    User,
    Admin,
    Post
}

enum WriteAccess{
    ReadOnly,
    ReadWrite,
    Requested,
    Rejected
}

enum NotificationType {
    Info,
    Warning,
    Error,
    Success
}
export { UserRole, ApprovalStatus  , ApprovalType , WriteAccess , NotificationType };


