import { Button, Typography } from "@ui-elements/components";
import {
  Card,
  Header,
  CompanyRow,
  Avatar,
  NotesBlock,
  NotesText,
  StatusBadge,
  Divider,
  Actions,
  RoleText,
  STATUS_ICONS,
} from "./styled";

export const JobCard = ({ job, onStatusChange, onDelete }) => {
  const initials = job.companyName?.[0]?.toUpperCase() ?? "?";

  return (
    <Card>
      <Header>
        <CompanyRow>
          <Avatar>{initials}</Avatar>
          <Typography name="heading5" weight={600}>
            {job.companyName}
          </Typography>
        </CompanyRow>
        <StatusBadge status={job.status}>
          {STATUS_ICONS[job.status]} {job.status}
        </StatusBadge>
      </Header>

      <RoleText>🧳 {job.role}</RoleText>

      {job.notes && (
        <NotesBlock>
          <span style={{ fontSize: 15, color: "#aaa", paddingTop: 1 }}>📝</span>
          <NotesText>{job.notes}</NotesText>
        </NotesBlock>
      )}

      <Divider />

      <Actions>
        <Button
          variant="secondary"
          size="sm"
          onClick={() => onStatusChange(job._id, job.status)}
        >
          ↻ Update status
        </Button>
        <Button variant="danger" size="sm" onClick={() => onDelete(job._id)}>
          🗑 Delete
        </Button>
      </Actions>
    </Card>
  );
};
