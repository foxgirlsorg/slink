import Footer from './card-footer.svelte';
import Header from './card-header.svelte';
import Title from './card-title.svelte';
import Root from './card.svelte';
import SelectableCard from './selectable-card.svelte';

export {
  Root,
  Title,
  Header,
  Footer,
  SelectableCard,
  //
  Root as CardRoot,
  Title as CardTitle,
  Header as CardHeader,
  Footer as CardFooter,
};

export {
  cardTheme,
  cardTitleTheme,
  cardHeaderTheme,
  cardFooterTheme,
} from './card.theme';

export type { CardVariants, CardTitleVariants } from './card.theme';
