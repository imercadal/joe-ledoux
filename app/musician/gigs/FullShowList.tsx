import { Show } from '../show-data';
import ShowCardWrapper from '../ShowCardWrapper';

export default function ShowList({ shows }: { shows: Show[] }) {

  return (
    <div>
      <ul role="list" className="grid grid-cols-1 gap-x-4 gap-y-6 sm:gap-x-6 xl:gap-x-8">
        {shows.map((show) => (
          <li key={show._id} className={`sm:flex p-3 rounded shadow-lg${show.showUrl ? ' hover:shadow-xl hover:bg-lightAccent/40 transition' : ''}`}>
            <ShowCardWrapper url={show.showUrl}>
              <p className='text-dark'>
                <strong>
                  {show.date.toLocaleDateString('en-US', {
                    month: 'long',
                    day: 'numeric',
                    year: 'numeric'
                  })} - {show.date.toLocaleTimeString('en-US', {
                    hour: 'numeric',
                    minute: 'numeric',
                    hour12: true
                  }).replace(' ', '').toLowerCase()}
                </strong>
              </p>
              <p className='text-dark text-xs mb-2'>{show.band}</p>
              <h4 className="text-lg font-bold">{show.title}</h4>
              <h2 className='inline mb-2'>{show.venue}</h2>
              {show.address && <p className="mt-1 text-dark text-xs">{show.address}</p>}
              {show.notes && <p className="text-dark text-xs mt-1">{show.notes}</p>}
            </ShowCardWrapper>
          </li>
        ))}
      </ul>
    </div>
  );
}