using { db.books as mybook } from '../db/booksdatamodel';

service Librarysrv {

    entity Booksset as projection on mybook.Books

}