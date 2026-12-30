public class LeaveManagement {

    public static void approveLeave(Id leaveId) {

        Leave_Request__c leave = [
            SELECT Id, Employee__c, Total_Days__c, Status__c
            FROM Leave_Request__c
            WHERE Id = :leaveId
            LIMIT 1
            FOR UPDATE
        ];

        if (leave.Status__c != 'Pending') {
            throw new AuraHandledException(
                'Only pending requests can be approved.'
            );
        }

        Employee__c emp = [
            SELECT Id, Leave_Balance__c
            FROM Employee__c
            WHERE Id = :leave.Employee__c
            LIMIT 1
            FOR UPDATE
        ];

        if (emp.Leave_Balance__c < leave.Total_Days__c) {
            throw new AuraHandledException(
                'Insufficient leave balance.'
            );
        }

        emp.Leave_Balance__c -= leave.Total_Days__c;

        leave.Status__c = 'Approved';

        update emp;
        update leave;
    }
}
