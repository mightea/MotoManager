import { Modal } from "~/components/modal";
import { IssueForm, type IssueIntent } from "~/components/issue-form";
import type { DistanceUnit, Issue, OdometerChange } from "~/types/db";

interface IssueDialogProps {
  isOpen: boolean;
  onClose: () => void;
  motorcycleId: number;
  defaultOdo?: number | null;
  odometerChanges?: OdometerChange[];
  odometerUnit?: DistanceUnit;
  initialIssue?: Issue | null;
  onIssueSaved?: (intent: IssueIntent) => void;
}

export function IssueDialog({ isOpen, onClose, motorcycleId, defaultOdo, odometerChanges, odometerUnit, initialIssue, onIssueSaved }: IssueDialogProps) {
  const isEditing = Boolean(initialIssue);

  const handleSuccess = (intent: IssueIntent) => {
    onClose();
    onIssueSaved?.(intent);
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={isEditing ? "Mangel bearbeiten" : "Neuer Mangel"}
      description={
        isEditing
          ? "Passe die Angaben zum Mangel an und speichere die Änderungen."
          : "Erfasse einen neuen Mangel und halte den Überblick über offene Arbeiten."
      }
    >
      <IssueForm
        motorcycleId={motorcycleId}
        defaultOdo={defaultOdo}
        odometerChanges={odometerChanges}
        odometerUnit={odometerUnit}
        initialIssue={initialIssue}
        onSuccess={handleSuccess}
        onCancel={onClose}
      />
    </Modal>
  );
}
