import type { ResolvedProduction } from '@/data/utils';

import { formatList } from '../../utils/string';
import { Link } from '../Link/Link';

type ProductionProps = ResolvedProduction;

function Production(props: ProductionProps) {
  const { directors, name, organization, role, url } = props;

  return (
    <p>
      {url ? (
        <Link to={url}>
          <strong>„{name}“</strong>
        </Link>
      ) : (
        <strong>„{name}“</strong>
      )}
      , {role}
      <br />
      Regie: {formatList(directors.map((director) => director.name))},{' '}
      <Link to={organization.url}>{organization.name}</Link>
    </p>
  );
}

export type { ProductionProps };
export { Production };
