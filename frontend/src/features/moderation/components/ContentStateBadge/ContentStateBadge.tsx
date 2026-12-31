import Badge from '../../../../shared/components/Badge/Badge'

function ContentStateBadge({ hidden }: { hidden: boolean }) {
  return hidden ? <Badge tone="dark">숨김</Badge> : <Badge>공개</Badge>
}

export default ContentStateBadge
