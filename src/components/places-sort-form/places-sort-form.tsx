// places__options--opened

export default function PlacesSortForm(): JSX.Element {
  return (
    <form className="places__sorting" action="#" method="get">
      <span className="places__sorting-caption">Sort by</span>
      <span className="places__sorting-type" tabIndex={0}>
        Popular
        <svg className="places__sorting-arrow" width="7" height="4">
          <use xlinkHref="#icon-arrow-select"></use>
        </svg>
      </span>
      <ul className="places__options places__options--custom">
        {
          [
            'Popular', 'Price: low to high', 'Price: high to low', 'Top rated first'
          ].map(
            (option: string, idx: number) => (
              <li
                className={`places__option ${idx === 0 ? 'places__option--active' : ''}`}
                tabIndex={0}
                key={option.replaceAll(' ', '_')}
              >
                {option}
              </li>
            )
          )
        }
      </ul>
    </form>
  );
}
