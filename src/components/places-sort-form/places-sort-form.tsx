import { memo, NamedExoticComponent, useRef } from 'react';
import { SortType } from '../../const';

type PlacesSortFormProps = {
  selectedOption: SortType;
  handleSortOptionClick: (sortType: SortType) => void;
};

const OPENED_LIST_CLASS = 'places__options--opened';

const SortOptions: Record<SortType, string> = {
  [SortType.Default]: 'Popular',
  [SortType.PriceLowHigh]: 'Price: low to high',
  [SortType.PriceHighLow]: 'Price: high to low',
  [SortType.Rating]: 'Top rated first'
};

const PlacesSortForm: NamedExoticComponent<PlacesSortFormProps> = memo(({selectedOption, handleSortOptionClick}: PlacesSortFormProps): JSX.Element => {
  const optionsRef = useRef<HTMLUListElement>(null);

  const handleSortingTypeClick: React.MouseEventHandler<HTMLSpanElement> = () => {
    if (optionsRef.current) {
      optionsRef.current.classList.toggle(OPENED_LIST_CLASS);
    }
  };

  return (
    <form className="places__sorting" action="#" method="get">
      <span className="places__sorting-caption">Sort by</span>
      <span
        className="places__sorting-type"
        tabIndex={0}
        onClick={handleSortingTypeClick}
      >
        {SortOptions[selectedOption]}
        <svg className="places__sorting-arrow" width="7" height="4">
          <use xlinkHref="#icon-arrow-select"></use>
        </svg>
      </span>
      <ul className="places__options places__options--custom" ref={optionsRef}>
        {
          (Object.values(SortType) as Array<SortType>).map((type) => (
            <li
              className={`places__option ${type === selectedOption ? 'places__option--active' : ''}`}
              tabIndex={0}
              key={type}
              onClick={() => handleSortOptionClick(type)}
            >
              {SortOptions[type]}
            </li>
          ))
        }
      </ul>
    </form>
  );
});

PlacesSortForm.displayName = 'PlacesSortForm';

export default PlacesSortForm;
