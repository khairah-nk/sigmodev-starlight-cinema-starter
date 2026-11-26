import BookingSummary from '../components/BookingSummary.jsx'
import { booking } from '../data/booking.js'
import { currentUser } from '../data/currentUser.js'

function Booking() {
  console.log('booking', booking)
  console.log('currentUser', currentUser)
  return <BookingSummary items={booking} member={currentUser} />
}

export default Booking
