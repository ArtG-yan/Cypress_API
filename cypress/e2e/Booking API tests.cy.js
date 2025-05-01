import { faker } from '@faker-js/faker'
describe('Booking API', () => {
  it('Creates and retrieves a booking', () => {
    cy.request({
      method: 'POST',
      url: 'https://restful-booker.herokuapp.com/auth',
      body: {
        "username": "admin",
        "password": "password123"
      }
      
     }).then((response) => {
      expect(response.status).to.eq(200)
      expect(response.body).to.have.property('token')
      const token = response.body.token
      cy.wrap(token).as('accesstoken')
    })
    
    cy.get('@accesstoken').then((token) => {
      const firstname = faker.person.firstName()
      const lastname = faker.person.lastName()
      cy.request({
       method: 'POST',
       url: 'https://restful-booker.herokuapp.com/booking',
       headers: {
         'Cookie': `token = ${token}`
         },
       body: {
          "firstname": firstname,
          "lastname" : lastname,
          "totalprice" : 111,
          "depositpaid" : true,
          "bookingdates" : {
              "checkin" : "2018-01-01",
              "checkout" : "2019-01-01"
          },
          "additionalneeds" : "Breakfast"
        }
      })
    }).then((response) => {
        const firstname = response.body.booking.firstname
        const lastname = response.body.booking.lastname
        expect(response.status).to.eq(200)
        expect(response.body.booking).to.have.property('firstname', firstname)
        expect(response.body.booking).to.have.property('lastname', lastname)
        const id = response.body.bookingid
        cy.wrap(id).as('bookingId')
    })
    cy.get('@bookingId').then((id) => {
      cy.request({
        method: 'GET',
        url: `https://restful-booker.herokuapp.com/booking/${id}`
      })
    }).then((response) => {
        const firstname = response.body.firstname
        const lastname = response.body.lastname  
        expect(response.status).to.eq(200)
        expect(response.body).to.have.property('firstname', firstname)
        expect(response.body).to.have.property('lastname', lastname)
        expect(response.body).to.have.property('additionalneeds', 'Breakfast')
    })
  })
})