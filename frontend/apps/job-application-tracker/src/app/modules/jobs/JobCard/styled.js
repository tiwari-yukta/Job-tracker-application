import styled from "styled-components";

export const Card = styled.article`
  background: white;
  border-radius: 12px;
  border: 0.5px solid #e4e2dc;
  border-left: 3px solid transparent;
  padding: 18px 20px;
  display: flex;
  flex-direction: column;
  gap: 14px;
  transition:
    border-left-color 0.18s ease,
    box-shadow 0.18s ease;
  cursor: pointer;

  &:hover {
    border-left-color: #378add;
    box-shadow: 0 2px 12px rgba(0, 0, 0, 0.06);
  }
`;

export const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
`;

export const CompanyRow = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
`;

export const Avatar = styled.div`
  width: 36px;
  height: 36px;
  border-radius: 8px;
  background: #e6f1fb;
  color: #185fa5;
  font-size: 13px;
  font-weight: 600;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
`;

export const STATUS_STYLES = {
  Applied: { bg: "#E1F5EE", color: "#085041" },
  Interview: { bg: "#FAEEDA", color: "#633806" },
  Offer: { bg: "#EAF3DE", color: "#27500A" },
  Rejected: { bg: "#FCEBEB", color: "#501313" },
};

export const STATUS_ICONS = {
  Applied: "→",
  Interview: "◷",
  Offer: "✓",
  Rejected: "✕",
};

export const StatusBadge = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 3px 9px;
  border-radius: 20px;
  font-size: 11.5px;
  font-weight: 500;
  letter-spacing: 0.01em;
  white-space: nowrap;
  flex-shrink: 0;
  background: ${({ status }) => STATUS_STYLES[status]?.bg ?? "#f1f3f4"};
  color: ${({ status }) => STATUS_STYLES[status]?.color ?? "#37352f"};
`;

export const RoleText = styled.p`
  margin: 0;
  font-size: 13px;
  color: #787774;
  display: flex;
  align-items: center;
  gap: 6px;
`;

export const NotesBlock = styled.div`
  display: flex;
  gap: 8px;
  background: #f8f7f5;
  border-radius: 8px;
  padding: 10px 12px;
`;

export const NotesText = styled.p`
  margin: 0;
  font-size: 13px;
  color: #787774;
  line-height: 1.55;
`;

export const Divider = styled.hr`
  border: none;
  border-top: 0.5px solid #e4e2dc;
  margin: 0 -20px;
`;

export const Actions = styled.div`
  display: flex;
  gap: 8px;
`;
