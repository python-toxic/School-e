import { Card, CardContent, CardHeader, CardTitle } from "../ui/card.jsx";
import { Badge } from "../ui/badge.jsx";

export default function MyIssuedBook({ issuedBooks }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">My Issued Books</CardTitle>
      </CardHeader>
      <CardContent>
        {issuedBooks.length === 0 ? (
          <p className="text-sm text-muted-foreground text-center py-4">
            No books issued yet.
          </p>
        ) : (
          <ul className="space-y-3">
            {issuedBooks.map((book) => (
              <li key={book._id || book.id} className="flex justify-between items-center border-b pb-2 last:border-0">
                <div>
                  <div className="font-medium text-sm">📘 {book.title}</div>
                  <div className="text-xs text-gray-500">
                    Due: {new Date(book.dueDate).toLocaleDateString()}
                  </div>
                </div>
                <Badge variant={book.status === 'Overdue' ? 'destructive' : 'outline'}>
                  {book.status}
                </Badge>
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}
